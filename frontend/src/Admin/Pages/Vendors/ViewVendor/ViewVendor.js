// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import "./ViewVendor.css";

// const ViewVendor = () => {
//   const [vendor, setVendor] = useState(null);

//   useEffect(() => {
// setVendor({
//   _id: "698c2a49815dbbf4456c7b6c",
//   role: "vendor",
//   businessname: "DDD Events & Decor",
//   ownername: "Asc Patel",
//   email: "kardanideep1@gmail.com",
//   number: "9727927266",
//   city: "Rajkot",
//   area: "Kalawad Road",
//   address: "Shop No 12, Silver Complex",
//   pincode: "360005",
//   landmark: "Near Crystal Mall",
//   business_description: "We provide wedding decoration, catering and event management services across Gujarat.",
//   services_offered: "Wedding Decor, Catering, Photography, DJ Sound",
//   categories: ["Wedding", "Decoration", "Catering"],
//   status: "Pending",
//   isEmailVerified: true,
//   createdAt: "2026-02-11T07:05:45.595+00:00",
//   updatedAt: "2026-02-11T07:06:21.039+00:00",
// });

//   }, []);

//   if (!vendor) return <p>Loading...</p>;

//   return (
//     <div className="admin-view-vendor-container">
//       <div className="view-vendor-header">
//         <div>
//           <h2>
//             <i class="fa-solid fa-briefcase"></i> View Vendor Details
//           </h2>
//           <p>Review complete information about the selected vendor account.</p>
//         </div>
//       </div>

//       {/* ✅ CARD */}
//       <div className="admin-vendor-card">
//         <div className="admin-vendor-row">
//           <strong>Business Name</strong>
//           <span>{vendor.businessname}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Owner Name</strong>
//           <span>{vendor.ownername}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Email</strong>
//           <span>{vendor.email}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Mobile</strong>
//           <span>{vendor.number}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>City</strong>
//           <span>{vendor.city}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Area</strong>
//           <span>{vendor.area}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Address</strong>
//           <span>{vendor.address || "-"}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Pincode</strong>
//           <span>{vendor.pincode || "-"}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Landmark</strong>
//           <span>{vendor.landmark || "-"}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Business Description</strong>
//           <span>{vendor.business_description || "-"}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Services Offered</strong>
//           <span>{vendor.services_offered || "-"}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Categories</strong>
//           <span>
//             {vendor.categories?.length > 0
//               ? vendor.categories.join(", ")
//               : "No Categories"}
//           </span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Status</strong>
//           <span>{vendor.status}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Email Verified</strong>
//           <span>{vendor.isEmailVerified ? "Yes" : "No"}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Created At</strong>
//           <span>{new Date(vendor.createdAt).toLocaleString()}</span>
//         </div>

//         <div className="admin-vendor-row">
//           <strong>Updated At</strong>
//           <span>{new Date(vendor.updatedAt).toLocaleString()}</span>
//         </div>
//       </div>

//       {/* ✅ ACTIONS */}
//       <div className="admin-vendor-actions">
//         <Link
//           to={`/admin/vendors/edit/${vendor._id}`}
//           className="admin-edit-vendor-btn"
//         >
//           <i class="fa-solid fa-pencil"></i> Edit Vendor
//         </Link>
   
//              <Link
//           to={`/admin/vendors/service/${vendor._id}`}
//           className="admin-edit-vendor-btn"
//         >
//          <i class="fa-solid fa-wrench"></i>  Service Offer
//         </Link>

//         <button className="admin-delete-vendor-btn">
//           <i class="fa-solid fa-trash"></i> Delete Vendor
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ViewVendor;
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import "./ViewVendor.css";


import { useAdminVendors } from "../../../Context/AdminVendorsContext";
import { useAdminServices } from "../../../Context/AdminServicesContext";

const ViewVendor = () => {
  const { id } = useParams();

  
  const { vendors } = useAdminVendors();
  const {services} = useAdminServices();

 
  const vendor = useMemo(() => {
    return vendors.find((v) => v._id === id);
  }, [vendors, id]);

    const vendorCategories = useMemo(() => {
    if (!services || !vendor) return [];

    const filtered = services.filter((s) => s.vendor?.vendorId === vendor._id);

    const names = filtered.map((s) => s.category?.name);

    return [...new Set(names)];
  }, [services, vendor]);

  if (!vendor) return <p>Loading...</p>;

 

  return (
    <div className="admin-view-vendor-container">
      <div className="view-vendor-header">
        <div>
          <h2>
            <i className="fa-solid fa-briefcase"></i> View Vendor Details
          </h2>
          <p>Review complete information about the selected vendor account.</p>
        </div>
      </div>

      
      <div className="admin-vendor-card">
        <div className="admin-vendor-row">
          <strong>Business Name</strong>
          <span>{vendor.businessname}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Owner Name</strong>
          <span>{vendor.ownername}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Email</strong>
          <span>{vendor.email}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Mobile</strong>
          <span>{vendor.number}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>City</strong>
          <span>{vendor.city}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Area</strong>
          <span>{vendor.area}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Address</strong>
          <span>{vendor.address || "-"}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Pincode</strong>
          <span>{vendor.pincode || "-"}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Landmark</strong>
          <span>{vendor.landmark || "-"}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Business Description</strong>
          <span>{vendor.business_description || "-"}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Services Offered</strong>
          <span>{vendor.services_offered || "-"}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Categories</strong>
          <span>
             {vendorCategories.length > 0
                    ? vendorCategories.join(", ")
                    : "No services added yet"}
          </span>
        </div>

        <div className="admin-vendor-row">
          <strong>Status</strong>
          <span>{vendor.status}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Email Verified</strong>
          <span>{vendor.isEmailVerified ? "Yes" : "No"}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Created At</strong>
          <span>{new Date(vendor.createdAt).toLocaleString()}</span>
        </div>

        <div className="admin-vendor-row">
          <strong>Updated At</strong>
          <span>{new Date(vendor.updatedAt).toLocaleString()}</span>
        </div>
      </div>

     
      <div className="admin-vendor-actions">
        <Link
          to={`/admin/vendors/edit/${vendor._id}`}
          className="admin-edit-vendor-btn"
        >
          <i className="fa-solid fa-pencil"></i> Edit Vendor
        </Link>

        <Link
          to={`/admin/vendors/service/${vendor._id}`}
          className="admin-edit-vendor-btn"
        >
          <i className="fa-solid fa-wrench"></i> Service Offer
        </Link>

        <button className="admin-delete-vendor-btn">
          <i className="fa-solid fa-trash"></i> Delete Vendor
        </button>
      </div>
    </div>
  );
};

export default ViewVendor;
