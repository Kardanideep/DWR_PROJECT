// import { useEffect, useState } from "react";
// import "./Vendors.css";

// const Vendors = () => {
//   const [vendors, setVendors] = useState([]);

//   useEffect(() => {
//     setVendors([
//       {
//         id: 1,
//         name: "Rahul Patel",
//         email: "rahul@gmail.com",
//         city: "Ahmedabad",
//         status: "Active",
//       },
//       {
//         id: 2,
//         name: "Priya Shah",
//         email: "priya@gmail.com",
//         city: "Surat",
//         status: "Active",
//       },
//       {
//         id: 3,
//         name: "Amit Kumar",
//         email: "amit@gmail.com",
//         city: "Rajkot",
//         status: "Blocked",
//       },
//     ]);
//   }, []);

//   return (
//     <div className="admin-vendors">
//       {/* ✅ HEADER */}
//       <div className="dashboard-header">
//         <div>
//           <h2>Manage Vendors</h2>
//           <p>View, edit and manage all registered vendors from this panel.</p>
//         </div>
//       </div>

//       <div className="vendor-table-wrapper">
//         <table className="vendor-table">
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>City</th>
//               <th>Status</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {vendors.map((vendor, index) => (
//               <tr key={vendor.id}>
//                 <td>{index + 1}</td>
//                 <td>{vendor.name}</td>
//                 <td>{vendor.email}</td>
//                 <td>{vendor.city}</td>
//                 <td>
//                   <span className={`vendor-status ${vendor.status.toLowerCase()}`}>
//                     {vendor.status}
//                   </span>
//                 </td>
//                 <td>
//                   <a
//                     href={`/admin/vendors/view/${vendor.id}`}
//                     className="vendor-edit-btn"
//                   >
//                     View
//                   </a>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Vendors;
import { useEffect } from "react";
import "./Vendors.css";

import { useAdminVendors } from "../../../Context/AdminVendorsContext";

const Vendors = () => {
  const { vendors, loadingVendors, fetchVendors } = useAdminVendors();

  useEffect(() => {
    if (!vendors.length) {
      fetchVendors();
    }
  }, []);

  return (
    <div className="admin-vendors">
      <div className="dashboard-header">
        <div>
          <h2>Manage Vendors</h2>
          <p>View, edit and manage all registered vendors from this panel.</p>
        </div>
      </div>

      {loadingVendors && <p>Loading vendors...</p>}

      {!loadingVendors && vendors.length > 0 && (
        <div className="vendor-table-wrapper">
         <table className="vendor-table">
  <thead>
    <tr>
      <th>#</th>
      <th>Name</th>
      <th>Email</th>
      <th>City</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  </thead>

  <tbody>
    {vendors.map((vendor, index) => (
      <tr key={vendor._id}>
        <td>{index + 1}</td>

        <td className="vendor-name">{vendor.ownername}</td>
        <td>{vendor.email}</td>
        <td>{vendor.city}</td>

        <td>
          <span
            className={`vendor-status-badge ${vendor.status?.toLowerCase()}`}
          >
            {vendor.status}
          </span>
        </td>

        <td>
          <a
            href={`/admin/vendors/view/${vendor._id}`}
            className="vendor-view-btn"
          >
            View Details
          </a>
        </td>
      </tr>
    ))}
  </tbody>
</table>

          {!loadingVendors && vendors.length === 0 && <p>No vendors found.</p>}
        </div>
      )}

      {!loadingVendors && vendors.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">
            <i className="fa-regular fa-user"></i>
          </div>

          <h3>No Vendors Found</h3>
          <p>There are currently no vendors available in the system.</p>
        </div>
      )}
    </div>
  );
};

export default Vendors;
