const Service = require("../models/service");
const cloudinary = require("../config/cloudinary");
const mongoose = require("mongoose");
const Vendor = require("../models/vender");

// exports.createService = async (req, res) => {
//   try {
//     const vendorId = req.vendorId;
//     const { category, name, description, city } = req.body;

//     if (!req.files || req.files.length < 1) {
//       return res.status(400).json({
//         message: "Minimum 1 images are required",
//       });
//     }

//     if (req.files.length > 5) {
//       return res.status(400).json({
//         message: "Maximum 5 images allowed",
//       });
//     }

//     let categoryData =
//       typeof category === "string" ? JSON.parse(category) : category;

//     const imageUrls = req.files.map((file) => file.path);

//     const service = await Service.create({
//       category: {
//         id: categoryData.id,
//         name: categoryData.name,
//         leadCost: categoryData.leadCost,
//       },
//       name,
//       description,
//       city,
//       images: imageUrls,
//       vendor: vendorId,
//     });

//     res.status(201).json({
//       message: "Service created successfully",
//       service,
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: "Service creation failed",
//       error: error.message,
//     });
//   }
// };

exports.createService = async (req, res) => {
  try {
    const vendorId = req.vendorId;
    const { category, name, description } = req.body;

    // images validation
    if (!req.files || req.files.length < 1) {
      return res.status(400).json({ message: "Minimum 1 image required" });
    }

    if (req.files.length > 5) {
      return res.status(400).json({ message: "Maximum 5 images allowed" });
    }

    // parse category
    const categoryData =
      typeof category === "string" ? JSON.parse(category) : category;

    // find vendor
    const vendor = await Vendor.findById(vendorId);
    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    const imageUrls = req.files.map((file) => file.path);

    // create service with vendor snapshot
    const service = await Service.create({
      category: {
        id: categoryData.id,
        name: categoryData.name,
        leadCost: categoryData.leadCost,
      },
      name,
      description,
      images: imageUrls,

      vendor: {
        vendorId: vendor._id,
        businessname: vendor.businessname,
        ownername: vendor.ownername,
        email: vendor.email,
        phone: vendor.number,
        city: vendor.city,
        area: vendor.area,
        address: vendor.address,
        pincode: vendor.pincode,
        landmark: vendor.landmark,
      },
    });

    res.status(201).json({
      success: true,
      message: "Service created successfully",
      service: {
        category: service.category,
        name: service.name,
        description: service.description,
        images: service.images,
        vendor: service.vendor.vendorId,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Service creation failed",
      error: error.message,
    });
  }
};

exports.getMyServices = async (req, res) => {
  try {
    const vendorId = req.vendorId;

    const services = await Service.find({ "vendor.vendorId": vendorId }).sort({
      createdAt: -1,
    });

    res.json({ services });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch services" });
  }
};

// exports.updateService = async (req, res) => {
//   try {
//     const vendorId = req.vendorId;
//     const serviceId = req.params.id;
//      console.log(vendorId, serviceId)

//     if (!mongoose.Types.ObjectId.isValid(serviceId)) {
//       return res.status(400).json({ message: "Invalid service ID" });
//     }

//     const service = await Service.findOne({
//       _id: serviceId,
//       vendor: vendorId,
//     });

//     if (!service) {
//       return res.status(404).json({
//         message: "Service not found or unauthorized",
//       });
//     }

//     const { name, description, status, category } = req.body;

//     if (name !== undefined) service.name = name;
//     if (description !== undefined) service.description = description;
//     if (status !== undefined) service.status = status;

//     if (category) {
//       const categoryData =
//         typeof category === "string" ? JSON.parse(category) : category;

//       service.category = {
//         id: categoryData.id,
//         name: categoryData.name,
//         leadCost: categoryData.leadCost,
//       };
//     }

//     if (req.files && req.files.length > 0) {

//       if (service.images?.length > 0) {
//         for (const img of service.images) {
//           const publicId = img.split("/").pop().split(".")[0];
//           await cloudinary.uploader.destroy(`services/${publicId}`);
//         }
//       }

//       service.images = req.files.map((file) => file.path);
//     }

//     await service.save();

//     res.json({
//       message: "Service updated successfully",
//       service,
//     });
//   } catch (error) {
//     console.error("Update Service Error:", error);

//     res.status(500).json({
//       message: "Failed to update service",
//     });
//   }
// };
exports.updateService = async (req, res) => {
  try {
    const vendorId = req.vendorId;
    const serviceId = req.params.id;
    

    if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return res.status(400).json({ message: "Invalid service ID" });
    }

    const service = await Service.findOne({
      _id: serviceId,
      // "vendor.vendorId": vendorId,
    });

    if (!service) {
      return res.status(404).json({
        message: "Service not found or unauthorized",
      });
    }

    const { name, description, status, category, removedImages } = req.body;

    if (name !== undefined) service.name = name;
    if (description !== undefined) service.description = description;
    if (status !== undefined) service.status = status;

    if (category) {
      const categoryData =
        typeof category === "string" ? JSON.parse(category) : category;

      service.category = {
        id: categoryData.id,
        name: categoryData.name,
        leadCost: categoryData.leadCost,
      };
    }

    if (removedImages) {
      const removed =
        typeof removedImages === "string"
          ? JSON.parse(removedImages)
          : removedImages;

      for (const imgUrl of removed) {
        const publicId = imgUrl.split("/").pop().split(".")[0];
        await cloudinary.uploader.destroy(`services/${publicId}`);
      }

      service.images = service.images.filter((img) => !removed.includes(img));
    }

    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file) => file.path);
      service.images.push(...newImages);
    }

    await service.save();

    res.json({
      message: "Service updated successfully",
      service,
    });
  } catch (error) {
    console.error("Update Service Error:", error);
    res.status(500).json({
      message: "Failed to update service",
    });
  }
};

exports.toggleServiceStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const vendorId = req.vendorId;

    const service = await Service.findOne({
      _id: id,
      "vendor.vendorId": vendorId,
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    service.status = service.status === "active" ? "inactive" : "active";
    await service.save();

    return res.status(200).json({
      success: true,
      message: `Service ${
        service.status === "active" ? "enabled" : "disabled"
      } successfully!`,
      status: service.status,
    });
  } catch (error) {
    console.error("Toggle service status error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while updating service status",
    });
  }
};

exports.deleteService = async (req, res) => {
  try {
    const vendorId = req.vendorId;
    const serviceId = req.params.id;

    const service = await Service.findOne({
      _id: serviceId,
      // "vendor.vendorId": vendorId,
    });

    if (!service) {
      return res.status(404).json({
        message: "Service not found or unauthorized",
      });
    }

    if (service.images && service.images.length > 0) {
      for (const img of service.images) {
        const publicId = img.split("/").pop().split(".")[0];
        await cloudinary.uploader.destroy(`services/${publicId}`);
      }
    }

    await Service.deleteOne({ _id: serviceId });

    res.json({
      message: "Service deleted successfully",
      serviceId,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete service",
      error: error.message,
    });
  }
};
