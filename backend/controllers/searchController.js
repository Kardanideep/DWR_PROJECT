const Service = require("../models/service");

// const Service = require("../models/Service");

// exports.searchServices = async (req, res) => {
//   try {
//     const { category_id, city } = req.query;

//     let filter = {
//       status: "active",
//     };

//     // filter by category.id
//     if (category_id) {
//       filter["category.id"] = Number(category_id);
//     }

//     const services = await Service.find(filter)
//       .populate({
//         path: "vendor",
//         select: "city address phone email",
//         match: city
//           ? { city: { $regex: `^${city}$`, $options: "i" } }
//           : {},
//       })
//       .select("name images category review vendor")
//       .sort({ createdAt: -1 });

//     // remove services where vendor is null (city not matched)
//     const formattedData = services
//       .filter((s) => s.vendor)
//       .map((service) => ({
//         serviceName: service.name,
//         images: service.images, // ✅ ALL images
//         category: service.category,
//         review: service.review,

//         vendor: {
//           city: service.vendor.city,
//           address: service.vendor.address,
//           phone: service.vendor.phone,
//           email: service.vendor.email,
//         },
//       }));

//     res.status(200).json({
//       success: true,
//       total: formattedData.length,
//       data: formattedData,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Search failed",
//       error: error.message,
//     });
//   }
// };

exports.searchServices = async (req, res) => {
  try {
    const { category_id, city } = req.query;

    let filter = {
      status: "active",
    };

   
    if (category_id) {
      filter["category.id"] = Number(category_id);
    }

    
    if (city) {
      filter["vendor.city"] = { $regex: `^${city}$`, $options: "i" };
    }

    const services = await Service.find(filter)
      .select("name images category review vendor")
      .sort({ createdAt: -1 });

    const formattedData = services.map((service) => ({
      serviceName: service.name,
      images: service.images,
      category: service.category,
      review: service.review,
      vendor: {
        city: service.vendor.city,
        address: service.vendor.address,
        phone: service.vendor.phone,
        email: service.vendor.email,
      },
    }));

    res.status(200).json({
      success: true,
      total: formattedData.length,
      data: formattedData,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Search failed",
      error: error.message,
    });
  }
};

