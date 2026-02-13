const express = require("express");
const {
   createService,
   getMyServices,
   updateService,
   toggleServiceStatus,
   deleteService
} = require("../controllers/serviceController");
const {authVendor} = require("../middlewares/vendorMiddleware")
const upload = require("../middlewares/upload");


const router = express.Router();

router.post(
  "/create",
  authVendor,
  upload.array("images", 5), 
  createService
);

router.get(
  "/my",
  authVendor,
  getMyServices
);

router.put(
  "/:id",
  authVendor,
  upload.array("images", 5),
  updateService
);

router.put("/toggle/:id", authVendor, toggleServiceStatus);

router.delete(
  "/:id",
  authVendor,
  deleteService
);



module.exports = router;