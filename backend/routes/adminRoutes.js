const express = require("express");
const router = express.Router();
const {
  adminLogin,
  getAllUsers,
  getAllVendors,
  getAllServices,
  deleteUserByAdmin,
  deductPayment,
  logoutAdmin
} = require("../controllers/adminController");
const { authUser } = require("../middlewares/userMiddleware");

router.post("/login", adminLogin);
router.get("/users", getAllUsers);
router.get("/vendors", getAllVendors);
router.get("/services", getAllServices);
router.delete("/users/:id", authUser, deleteUserByAdmin);
router.put("/payments/deduct", authUser, deductPayment);
router.post("/logout", logoutAdmin);

module.exports = router;
