const express = require("express");
const {
  registerUser,
  loginUser,
  getUserProfile ,
  updateUserProfile,
  verifyUserOtp
} = require("../controllers/userController");
const {authUser} = require("../middlewares/userMiddleware");


const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", authUser, getUserProfile);
router.put("/profile", authUser, updateUserProfile);
router.post("/verify-otp", verifyUserOtp);



module.exports = router;
