// const mongoose = require("mongoose");

// const vendorSchema = new mongoose.Schema(
//   {
//     role: {
//       type: String,
//       default: "vendor",
//     },
//     businessname: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     ownername: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true,
//       lowercase: true,
//       trim: true,
//     },
//     number: {
//       type: String,
//       required: true,
//       match: [/^[6-9]\d{9}$/, "Please enter a valid mobile number"],
//     },
//     city: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     area: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     password: {
//       type: String,
//       required: true,
//       minlength: 8,
//     },
//   },
//   {
//     timestamps: true,
//   },
// );

// module.exports = mongoose.model("Vendor", vendorSchema);

const mongoose = require("mongoose");
const vendorSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      default: "vendor",
    },

    businessname: { type: String, required: true },
    ownername: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    number: {
      type: String,
      required: true,
      match: [/^[6-9]\d{9}$/, "Invalid mobile number"],
    },
    city: { type: String, required: true },
    area: { type: String, required: true },
    password: { type: String, required: true },

    address: { type: String, default: "" },
    pincode: { type: String, default: "" },
    landmark: { type: String, default: "" },
    business_description: { type: String, default: "" },
    services_offered: { type: String, default: "" },
    categories: [{ type: String }],
    status: { type: String, default: "Panding" },

    emailOtp: String,
    emailOtpExpiry: Date,
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
  },

  { timestamps: true },
);

module.exports = mongoose.model("Vendor", vendorSchema);
