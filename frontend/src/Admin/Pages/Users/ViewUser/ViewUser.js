// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import "./ViewUser.css";

// const ViewUser = () => {
//   const [user, setUser] = useState(null);

//   // ✅ Dummy dynamic data (replace with backend later)
//   useEffect(() => {
//     setUser({
//       _id: "698c2ada815dbbf4456c7b79",
//       role: "user",
//       fullname: "Kardani deep",
//       email: "kardanideep1@gmail.com",
//       mobile: "9727927266",
//       city: "rajkot",
//       isEmailVerified: true,
//       createdAt: "2026-02-11T07:08:10.082+00:00",
//       updatedAt: "2026-02-11T07:08:24.607+00:00",
//     });
//   }, []);

//   if (!user) return <p>Loading...</p>;

//   return (
//     <div className="view-user">
//       <div className="view-user-header">
//         <div>
//           <h2><i class="fa-regular fa-user"></i> View User Details</h2>
//           <p>Review complete information about the selected user account.</p>
//         </div>
//       </div>

//       <div className="user-card">
//         <div className="user-row">
//           <strong>Full Name:</strong>
//           <span>{user.fullname}</span>
//         </div>

//         <div className="user-row">
//           <strong>Email:</strong>
//           <span>{user.email}</span>
//         </div>

//         <div className="user-row">
//           <strong>Mobile:</strong>
//           <span>{user.mobile}</span>
//         </div>

//         <div className="user-row">
//           <strong>City:</strong>
//           <span>{user.city}</span>
//         </div>

//         <div className="user-row">
//           <strong>Role:</strong>
//           <span>{user.role}</span>
//         </div>

//         <div className="user-row">
//           <strong>Email Verified:</strong>
//           <span>{user.isEmailVerified ? "Yes" : "No"}</span>
//         </div>

//         <div className="user-row">
//           <strong>Created At:</strong>
//           <span>{new Date(user.createdAt).toLocaleString()}</span>
//         </div>

//         <div className="user-row">
//           <strong>Updated At:</strong>
//           <span>{new Date(user.updatedAt).toLocaleString()}</span>
//         </div>
//       </div>

//       {/* ✅ ACTION BUTTONS */}
//       <div className="user-actions">
//         <Link to={`/admin/users/edit/${user._id}`} className="edit-user-btn">
//          <i class="fa-solid fa-pencil"></i>  Edit User
//         </Link>

//         <button className="delete-user-btn"><i class="fa-solid fa-trash"></i> Delete User</button>
//       </div>
//     </div>
//   );
// };

// export default ViewUser;
import { useMemo } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import "./ViewUser.css";

import { useAdminUsers } from "../../../Context/AdminUsersContext";

const ViewUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { users, fetchUsers } = useAdminUsers();

  const user = useMemo(() => {
    return users.find((u) => u._id === id);
  }, [users, id]);

  if (!user) return <p>Loading...</p>;

  // 🔥 DELETE USER FUNCTION
  const handleDeleteUser = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      const adminToken = localStorage.getItem("adminToken");

      const res = await fetch(
        `http://localhost:5000/admin/users/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${adminToken}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      // 🔥 Refresh context list
      fetchUsers();

      // 🔥 Go back to users page
      navigate("/admin/users");
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="view-user">
      <div className="view-user-header">
        <div>
          <h2>
            <i className="fa-regular fa-user"></i> View User Details
          </h2>
          <p>Review complete information about the selected user account.</p>
        </div>
      </div>

      <div className="user-card">
        <div className="user-row">
          <strong>Full Name:</strong>
          <span>{user.fullname}</span>
        </div>

        <div className="user-row">
          <strong>Email:</strong>
          <span>{user.email}</span>
        </div>

        <div className="user-row">
          <strong>Mobile:</strong>
          <span>{user.mobile}</span>
        </div>

        <div className="user-row">
          <strong>City:</strong>
          <span>{user.city}</span>
        </div>

        <div className="user-row">
          <strong>Role:</strong>
          <span>{user.role}</span>
        </div>

        <div className="user-row">
          <strong>Email Verified:</strong>
          <span>{user.isEmailVerified ? "Yes" : "No"}</span>
        </div>

        <div className="user-row">
          <strong>Created At:</strong>
          <span>{new Date(user.createdAt).toLocaleString()}</span>
        </div>

        <div className="user-row">
          <strong>Updated At:</strong>
          <span>{new Date(user.updatedAt).toLocaleString()}</span>
        </div>
      </div>

      <div className="user-actions">
        <Link to={`/admin/users/edit/${user._id}`} className="edit-user-btn">
          <i className="fa-solid fa-pencil"></i> Edit User
        </Link>

        <button
          className="delete-user-btn"
          onClick={handleDeleteUser}
        >
          <i className="fa-solid fa-trash"></i> Delete User
        </button>
      </div>
    </div>
  );
};

export default ViewUser;
