const Vendor = require("../models/vender");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendEmailOtp = require("../utils/sendEmailOtp");


// exports.registerVendor = async (req, res) => {
//   try {
//     const {
//       businessname,
//       ownername,
//       email,
//       number,
//       city,
//       area,
//       password,
//       confirmPassword,
//     } = req.body;

//     if (
//       !businessname ||
//       !ownername ||
//       !email ||
//       !number ||
//       !city ||
//       !area ||
//       !password ||
//       !confirmPassword
//     ) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const match = password === confirmPassword;
//     if (!match) {
//       return res.status(400).json({ message: "Passwords do not match" });
//     }

//     const vendorExists = await Vendor.findOne({ email });
//     if (vendorExists) {
//       return res.status(400).json({ message: "Vendor already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     await Vendor.create({
//       businessname,
//       ownername,
//       email,
//       number,
//       city,
//       area,
//       password: hashedPassword,
//     });

//     res.status(201).json({ message: "Vendor registered successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message || "Server error" });
//   }
// };

exports.registerVendor = async (req, res) => {
  try {
    const {
      businessname,
      ownername,
      email,
      number,
      city,
      area,
      password,
      confirmPassword,
    } = req.body;

    if (
      !businessname ||
      !ownername ||
      !email ||
      !number ||
      !city ||
      !area ||
      !password ||
      !confirmPassword
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const vendorExists = await Vendor.findOne({ email });
    if (vendorExists) {
      return res.status(400).json({ message: "Vendor already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await Vendor.create({
      businessname,
      ownername,
      email,
      number,
      city,
      area,
      password: hashedPassword,
      isEmailVerified: false, 
    });

   
    await sendEmailOtp(Vendor, email);

    res.status(201).json({
      message: "Vendor registered successfully. OTP sent to email.",
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};


exports.loginVendor = async (req, res) => {
  try { 
    const { email, password } = req.body;
    // console.log(req.body)

    const vendor = await Vendor.findOne({ email });
    if (!vendor) {
      return res.status(401).json({ message: "Invalid email" });
    }

    const isMatch = await bcrypt.compare(password, vendor.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    if (!vendor.isEmailVerified) {
  return res.status(403).json({
    message: "Please verify your email before login",
  });
}

    const token = jwt.sign(
      { id: vendor._id, role: "vendor" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.json({
      token,
      vendor: {
        id: vendor._id,
        name: vendor.ownername,
        email: vendor.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message || "Server error" });
  }
};

exports.getVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.vendorId);

    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    res.json({
      vendor: {
        id: vendor._id,
        role: vendor.role,

        businessName: vendor.businessname,
        ownerName: vendor.ownername,
        email: vendor.email,
        mobile: vendor.number,

        city: vendor.city,
        area: vendor.area,
        address: vendor.address,
        pincode: vendor.pincode,
        landmark: vendor.landmark,

        description: vendor.business_description,
        servicesOffered: vendor.services_offered,

        categories: vendor.categories,
        createdAt: vendor.createdAt,
        status: vendor.status,
      },  
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to fetch vendor profile",
    });
  }
};

exports.updateVendor = async (req, res) => {
  try {
    const {
      business_name,
      owner_name,
      mobile,
      area, 
      address,
      pincode,
      landmark,
      business_description,
      services_offered,
      current_password,
      password,
      password_confirmation,
      status,
      vendorId,
    } = req.body;   



    console.log(req.body)

      const idToUpdate =
     vendorId
        ? vendorId
        : req.vendor.id;

    const vendor = await Vendor.findById(idToUpdate);

    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    vendor.businessname = business_name ?? vendor.businessname;
    vendor.ownername = owner_name ?? vendor.ownername;
    vendor.number = mobile ?? vendor.number;
    vendor.area = area ?? vendor.area;
    vendor.address = address ?? vendor.address;
    vendor.pincode = pincode ?? vendor.pincode;
    vendor.landmark = landmark ?? vendor.landmark;
    vendor.status = status ?? vendor.status;
    vendor.business_description = business_description ?? vendor.business_description;
    vendor.services_offered = services_offered ?? vendor.services_offered;

    if (password || password_confirmation) {
      if (!current_password) {
        return res
          .status(400)
          .json({ message: "Current password is required" });
      }

      if (password !== password_confirmation) {
        return res.status(400).json({ message: "Passwords do not match" });
      }

      const isMatch = await bcrypt.compare(current_password, vendor.password);

      if (!isMatch) {
        return res
          .status(401)
          .json({ message: "Current password is incorrect" });
      }

      const salt = await bcrypt.genSalt(10);
      vendor.password = await bcrypt.hash(password, salt);
    }

    await vendor.save();

    res.json({
      message: "Profile updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to update vendor profile",
    });
  }
};


exports.verifyVendorOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    // console.log(req.body);

    const vendor = await Vendor.findOne({ email });

    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    if (!vendor.emailOtp || vendor.emailOtp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    if (Date.now() > vendor.emailOtpExpiry) {
      return res.status(400).json({ message: "OTP expired" });
    }

    vendor.isEmailVerified = true;
    vendor.emailOtp = null;
    vendor.emailOtpExpiry = null;

    await vendor.save();

    res.json({
      success: true,
      message: "Email verified successfully",
    });
  } catch (error) {
    res.status(500).json({ message: "Verification failed" });
  }
};
