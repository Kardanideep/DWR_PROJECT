import { Link, useNavigate } from "react-router-dom";
import "./AdminSidebar.css";

const AdminSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("adminToken");

      await fetch("http://localhost:5000/admin/logout", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // remove token
      localStorage.removeItem("adminToken");

      // react redirect (NO reload)
      navigate("/");

    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <div className="admin-sidebar">
      <h3>
        <i className="fa-solid fa-user-tie"></i> Admin Panel
      </h3>

      <Link to="/admin/dashboard">Dashboard</Link>
      <Link to="/admin/users">Users</Link>
      <Link to="/admin/vendors">Vendors</Link>
      <Link to="/admin/vendors/services">Services</Link>
      <Link to="/admin/price">Price</Link>

      <a href="#" className="logout-link" onClick={handleLogout}>
        <i className="fa-solid fa-right-from-bracket"></i> Logout
      </a>
    </div>
  );
};

export default AdminSidebar;
