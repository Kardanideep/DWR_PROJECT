// const mongoose = require("mongoose");

// const serviceSchema = new mongoose.Schema(
//   {

//     category: {
//       id: {
//         type: Number,
//         required: true,
//       },
//       name: {
//         type: String,
//         required: true,
//       },
//       leadCost: {
//         type: Number,
//         required: true,
//       },
//     },

//     name: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     description: {
//       type: String,
//     },

//      images: {
//       type: [String], // Cloudinary URLs
//       validate: {
//         validator: function (arr) {
//           return arr.length >= 1 && arr.length <= 5;
//         },
//         message: "You must upload between 1 and 5 images",
//       },
//       required: true,
//     },

//     status: {
//       type: String,
//       enum: ["active", "inactive"],
//       default: "active",
//     },

//     review: {
//       type: String,
//       default: null,
//     },

//     city:{
//       type: String,
//       defafult: null
//     },

//     vendor: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Vendor",
//       required: true,
//     },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Service", serviceSchema);

const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    category: {
      id: { type: Number, required: true },
      name: { type: String, required: true },
      leadCost: { type: Number, required: true },
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    payment: {
      status: {
        type: String,
        enum: ["pending", "success", "failed"],
        default: "pending",
      },
      deductedAt: {
        type: Date,
      },
    },

    description: String,

    images: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => arr.length >= 1 && arr.length <= 5,
        message: "You must upload between 1 and 5 images",
      },
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    review: {
      type: String,
      default: null,
    },

    vendor: {
      vendorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vendor",
        required: true,
      },
      businessname: String,
      ownername: String,
      email: String,
      phone: String,
      city: String,
      area: String,
      address: String,
      pincode: String,
      landmark: String,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Service", serviceSchema);
