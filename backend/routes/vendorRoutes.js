const express = require("express");
const {
  registerVendor,
  loginVendor,
  getVendor,
  updateVendor,
  verifyVendorOtp
} = require("../controllers/vendorController");
const {authVendor} = require("../middlewares/vendorMiddleware")

const router = express.Router();

router.post("/register", registerVendor);
router.post("/login", loginVendor);
router.get("/profile",authVendor, getVendor);
router.put("/profile", authVendor, updateVendor);
router.post("/verify-otp", verifyVendorOtp);



module.exports = router;
