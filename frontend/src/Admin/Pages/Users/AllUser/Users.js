// import { useEffect, useState } from "react";
// import "./Users.css";

// const Users = () => {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     setUsers([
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
//     <div className="admin-users">
//       <div className="dashboard-header">
//         <div>
//           <h2 >Manage Users</h2>
//           <p >
//             View, edit and manage all registered users from this panel.
//           </p>
//         </div>
//       </div>

//       <div className="table-wrapper">
//         <table className="admin-table">
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>City</th>
//               <th>Status</th>
//               <th>Actions</th> {/* ✅ NEW COLUMN */}
//             </tr>
//           </thead>

//           <tbody>
//             {users.map((user, index) => (
//               <tr key={user.id}>
//                 <td>{index + 1}</td>
//                 <td>{user.name}</td>
//                 <td>{user.email}</td>
//                 <td>{user.city}</td>
//                 <td>
//                   <span className={`status ${user.status.toLowerCase()}`}>
//                     {user.status}
//                   </span>
//                 </td>

//                 {/* ✅ EDIT BUTTON */}
//                 <td>
//                   <a href={`/admin/users/view/${user.id}`} className="edit-btn">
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

// export default Users;
import { useEffect } from "react";
import "./Users.css";

import { useAdminUsers } from "../../../Context/AdminUsersContext";

const Users = () => {
  const { users, loadingUsers, fetchUsers } = useAdminUsers();

  useEffect(() => {
    if (!users.length) {
      fetchUsers();
    }
  }, []);

  return (
    <div className="admin-users">
      <div className="dashboard-header">
        <div>
          <h2>Manage Users</h2>
          <p>View, edit and manage all registered users from this panel.</p>
        </div>
      </div>

      {loadingUsers && <p>Loading users...</p>}

      {!loadingUsers && users.length > 0 && (
        <div className="table-wrapper">
          <table className="users-table">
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
              {users.map((user, index) => (
                <tr key={user._id}>
                  <td>{index + 1}</td>

                  <td className="users-name">{user.fullname}</td>
                  <td>{user.email}</td>
                  <td>{user.city}</td>

                  <td>
                    <span
                      className={`users-status ${
                        user.isEmailVerified ? "active" : "pending"
                      }`}
                    >
                      {user.isEmailVerified ? "Active" : "Pending"}
                    </span>
                  </td>

                  <td>
                    <a
                      href={`/admin/users/view/${user._id}`}
                      className="users-view-btn"
                    >
                      View Details
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!loadingUsers && users.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">
            <i className="fa-regular fa-user"></i>
          </div>

          <h3>No Users Found</h3>
          <p>There are currently no users available in the system.</p>
        </div>
      )}
    </div>
  );
};

export default Users;
