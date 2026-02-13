const Admin = require("../models/admin"); 
const User = require("../models/user");
const Vendor = require("../models/vender");
const Service = require("../models/service")
const jwt = require("jsonwebtoken");


exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(400).json({ message: "Admin not found" });
    }

    if (admin.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    
    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Admin Login Success",
      token: token,
      admin: {
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};


// get all user 
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password -emailOtp -emailOtpExpiry"); 
     

    res.status(200).json({
      success: true,
      totalUsers: users.length,
      users,
    });
  } catch (error) {
    console.log("Get All Users Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// get all vendor
exports.getAllVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find(); 

    res.status(200).json({
      success: true,
      totalVendors: vendors.length,
      vendors,
    });
  } catch (error) {
    console.log("Get All Vendors Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};



// get all services
exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalServices: services.length,
      services,
    });
  } catch (error) {
    console.log("Get All Services Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};



exports.deleteUserByAdmin = async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can delete users",
      });
    }

    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    await User.findByIdAndDelete(id);

    res.json({
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Server error",
    });
  }
};




exports.deductPayment = async (req, res) => {
  try {
    const { serviceIds } = req.body;

    if (!serviceIds || serviceIds.length === 0) {
      return res.status(400).json({ message: "No services selected" });
    }

    // ✅ Find services
    const services = await Service.find({
      _id: { $in: serviceIds },
    });

    if (!services.length) {
      return res.status(404).json({ message: "Services not found" });
    }

    // ⭐ ADMIN SECURITY:
    // calculate amount from DB (not frontend)
    const totalAmount = services.reduce((sum, s) => {
      if (
        s.payment?.status === "pending" ||
        s.payment?.status === "failed"
      ) {
        return sum + (s.category?.leadCost || 0);
      }
      return sum;
    }, 0);

    const vendorId = services[0].vendor.vendorId;

    const vendor = await Vendor.findById(vendorId);

    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    if (vendor.walletAmount < totalAmount) {
      return res.status(400).json({
        message: "Insufficient wallet balance",
      });
    }

    // ✅ Deduct wallet
    vendor.walletAmount -= totalAmount;
    await vendor.save();

    // ✅ Update payment status
    await Service.updateMany(
      { _id: { $in: serviceIds } },
      {
        $set: {
          "payment.status": "success",
          "payment.deductedAt": new Date(),
        },
      }
    );

    res.json({
      message: "Admin deduction successful",
      wallet: vendor.walletAmount,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.logoutAdmin = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(400).json({ message: "Token missing" });
    }

    const token = authHeader.split(" ")[1];

    console.log("Admin logout token:", token);


    return res.status(200).json({
      message: "Admin logged out successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Logout failed" });
  }
};
