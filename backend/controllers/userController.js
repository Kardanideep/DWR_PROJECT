const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmailOtp = require("../utils/sendEmailOtp");

// exports.registerUser = async (req, res) => {
//   try {
//     const { fullname, email, mobile, city, password, confirmPassword } = req.body;
//     console.log(req.body);

//     if (!fullname || !email || !mobile || !city || !password) {
//       return res.status(400).json({ message: "All fields are required" });
//     }


//     const match = password === confirmPassword;
//     if (!match) {
//       return res.status(400).json({ message: "Passwords do not match" });
//     }



//     const userExists = await User.findOne({ email });
//     console.log("userExists:", userExists);
//     if (userExists) {
//       return res.status(400).json({ message: "User already exists" });
//     }
   
//     const hashedPassword = await bcrypt.hash(password, 10);

//     await User.create({
//       fullname,  
//       email,
//       mobile,
//       city,
//       password: hashedPassword,
//     });

//     res.status(201).json({ message: "User registered successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message || "Server error" });
//   }
// };

exports.registerUser = async (req, res) => {
  try {
    const { fullname, email, mobile, city, password, confirmPassword } = req.body;

    if (!fullname || !email || !mobile || !city || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      fullname,
      email,
      mobile,
      city,
      password: hashedPassword,
      isEmailVerified: false,
    });

 
    await sendEmailOtp(User, email);

    res.status(201).json({
      message: "User registered successfully. OTP sent to email.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};



exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    };

    if (!user.isEmailVerified) {
  return res.status(403).json({
    message: "Please verify your email before login",
  });
}

    const token = jwt.sign(
      { id: user._id, role: "user" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.fullname,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};

exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId)

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
    user: {
        id: user._id,
        role: user.role,
        fullname: user.fullname,
        email: user.email,
        mobile: user.mobile,
        city: user.city,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};



exports.updateUserProfile = async (req, res) => {
  try {

    // 🔥 IMPORTANT CHANGE
    const userId =
      req.user.role === "admin" && req.body.userId
        ? req.body.userId
        : req.user.id;

    const {
      fullname,
      email,
      mobile,
      city,
      currentPassword,
      newPassword,
      confirmPassword,
    } = req.body;

    console.log(req.body);

    const user = await User.findById(userId).select("+password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ UPDATE BASIC FIELDS
    if (fullname) user.fullname = fullname;
    if (email) user.email = email;
    if (mobile) user.mobile = mobile;
    if (city) user.city = city;

    // 🔐 PASSWORD CHANGE
    if (currentPassword || newPassword || confirmPassword) {

      if (!currentPassword || !newPassword || !confirmPassword) {
        return res.status(400).json({
          message: "All password fields are required"
        });
      }

      if (newPassword !== confirmPassword) {
        return res.status(400).json({
          message: "New password and confirm password do not match"
        });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({
          message: "Password must be at least 6 characters"
        });
      }

      const isMatch = await bcrypt.compare(
        currentPassword,
        user.password
      );

      if (!isMatch) {
        return res.status(401).json({
          message: "Current password is incorrect"
        });
      }

      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(newPassword, salt);
    }

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user: {
        id: user._id,
        role: user.role,
        fullname: user.fullname,
        email: user.email,
        mobile: user.mobile,
        city: user.city,
        updatedAt: user.updatedAt,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: error.message || "Server error"
    });
  }
};

exports.verifyUserOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.emailOtp || user.emailOtp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (Date.now() > user.emailOtpExpiry) {
      return res.status(400).json({ message: "OTP expired" });
    }

    user.isEmailVerified = true;
    user.emailOtp = null;
    user.emailOtpExpiry = null;

    await user.save();

    res.json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Verification failed" });
  }
};
