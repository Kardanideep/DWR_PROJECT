// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import "./ServiceOffer.css";
// import { useNavigate } from "react-router-dom";

// const ServiceOffer = () => {
//   const [services, setServices] = useState([]);
//   const navigate = useNavigate();

//   // ✅ Dummy Data Based on Your Structure
//   useEffect(() => {
//     setServices([
//       {
//         _id: "1",
//         name: "66uiulul",
//         description: "",
//         status: "inactive",

//         category: {
//           id: 2,
//           name: "Electrician Services",
//           leadCost: 80,
//         },

//         images: [
//           "https://www.bookingnear.com/storage/blog/large_img-worlds-dubai.jpg",
//           "https://www.bookingnear.com/storage/blog/large_img-worlds-dubai.jpg",
//           "https://www.bookingnear.com/storage/blog/large_img-worlds-dubai.jpg",
//         ],

//         review: null,

//         vendor: {
//           _id: "v1",
//           name: "Demo Vendor",
//           email: "vendor@example.com",
//         },

//         createdAt: "2026-02-10T12:29:06.820+00:00",
//         updatedAt: "2026-02-10T13:28:13.813+00:00",
//       },
//     ]);
//   }, []);

//   return (
//     <div className="admin-services-container">
//       <a
//       className="go-to-back"
//         href="#"
//         onClick={(e) => {
//           e.preventDefault();
//           navigate(-1);
//         }}
//       >
//         <i className="fa-solid fa-arrow-left"></i> Go to view
//       </a>

//       <div className="service-vendor-header">
//         <div>
//           <h2>
//             <i class="fa-solid fa-wrench"></i> Services Offer
//           </h2>
//           <p>Edit or delete vendor services from here.</p>
//         </div>
//       </div>

//       {/* ✅ CARD GRID */}
//       <div className="admin-service-grid">
//         {services.map((service) => (
//           <div key={service._id} className="admin-service-card">
//             {/* IMAGE */}
//             <img
//               src={service.images[0]}
//               alt="service"
//               className="admin-service-img"
//             />

//             {/* DETAILS */}
//             {/* <div className="admin-service-content">
//               <h3>{service.name}</h3>

//               <p className="admin-service-category">
//                 {service.category.name}
//               </p>

//               <p className="admin-service-cost">
//                 Lead Cost: ₹ {service.category.leadCost}
//               </p>

//               <span className={`admin-service-status ${service.status}`}>
//                 {service.status}
//               </span>
//             </div> */}
//             <div className="admin-service-content">
//               <h3>{service.name}</h3>

//               <p>
//                 <strong>Category:</strong> {service.category?.name}
//               </p>

//               <p>
//                 <strong>Lead Cost:</strong> ₹ {service.category?.leadCost}
//               </p>

//               <p>
//                 <strong>Description:</strong>{" "}
//                 {service.description || "No description"}
//               </p>

//               <p>
//                 <strong>Status:</strong>
//                 <span className={`admin-service-status ${service.status}`}>
//                   {service.status}
//                 </span>
//               </p>

//               <p>
//                 <strong>Review:</strong> {service.review || "No review yet"}
//               </p>

//               <p>
//                 <strong>Created:</strong>{" "}
//                 {new Date(service.createdAt).toLocaleString()}
//               </p>

//               <p>
//                 <strong>Updated:</strong>{" "}
//                 {new Date(service.updatedAt).toLocaleString()}
//               </p>
//             </div>

//             {/* ACTIONS */}
//             <div className="admin-service-actions">
//               <Link
//                 to={`/admin/services/edit/${service._id}`}
//                 className="admin-edit-service-btn"
//               >
//                 Edit
//               </Link>

//               <button className="admin-delete-service-btn">Delete</button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ServiceOffer;
import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./ServiceOffer.css";

// ✅ Import Services Context
import { useAdminServices } from "../../../Context/AdminServicesContext";

const ServiceOffer = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { services, fetchServices } = useAdminServices();

  const vendorServices = useMemo(() => {
    return services.filter((service) => service.vendor?.vendorId === id);
  }, [services, id]);

  if (!vendorServices) return <p>Loading...</p>;

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?"))
      return;

    try {
      const token = localStorage.getItem("adminToken");

      const res = await fetch(`http://localhost:5000/service/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to delete service");
      }

      fetchServices();
      // setMsg("Service deleted successfully ");
      // setTimeout(() => {
      //   setMsg("");
      // }, 3000);
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="admin-services-container">
      <a
        className="go-to-back"
        href="#"
        onClick={(e) => {
          e.preventDefault();
          navigate(-1);
        }}
      >
        <i className="fa-solid fa-arrow-left"></i> Go to view
      </a>

      <div className="service-vendor-header">
        <div>
          <h2>
            <i className="fa-solid fa-wrench"></i> Services Offer
          </h2>
          <p>Edit or delete vendor services from here.</p>
        </div>
      </div>

      <div className="admin-service-grid">
        {vendorServices.map((service) => (
          <div key={service._id} className="admin-service-card">
            <div className="admin-service-images">
              {Array.isArray(service.images) &&
                service.images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`service-${index}`}
                    className="admin-service-img"
                  />
                ))}
            </div>

            <div className="admin-service-content">
              <h3>{service.name}</h3>

              <p>
                <strong>Category:</strong> {service.category?.name}
              </p>

              <p>
                <strong>Lead Cost:</strong> ₹ {service.category?.leadCost}
              </p>

              <p>
                <strong>Description:</strong>{" "}
                {service.description || "No description"}
              </p>

              <p>
                <strong>Status:</strong>
                <span className={`admin-service-status ${service.status}`}>
                  {service.status}
                </span>
              </p>

              <p>
                <strong>Review:</strong> {service.review || "No review yet"}
              </p>

              <p>
                <strong>Created:</strong>{" "}
                {new Date(service.createdAt).toLocaleString()}
              </p>

              <p>
                <strong>Updated:</strong>{" "}
                {new Date(service.updatedAt).toLocaleString()}
              </p>
            </div>

            <div className="admin-service-actions">
              <Link
                to={`/admin/services/edit/${service._id}`}
                className="admin-edit-service-btn"
              >
                Edit
              </Link>

              <button
                className="admin-delete-service-btn"
                onClick={() => handleDelete(service._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}

      
      </div>
        {vendorServices.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              <i class="fa-solid fa-wrench"></i>
            </div>

            <h3>No Services Found</h3>
            <p>
              This vendor has not added any services yet. Once services are
              created, they will appear here.
            </p>
          </div>
        )}
    </div>
  );
};

export default ServiceOffer;
