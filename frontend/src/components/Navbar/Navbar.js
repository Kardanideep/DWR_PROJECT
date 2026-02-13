import "./Navbar.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useVendor } from "../../context/VendorContext";
import { useUser } from "../../context/UserContext";



function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const { user, logout } = useUser();
  const { vendor,logoutV } = useVendor();

  const [auth, setAuth] = useState({
    isLoggedIn: false,
    role: null,
    name: "",
  });

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role === "vendor") {
      setAuth({
        isLoggedIn: true,
        role: "vendor",
        name: localStorage.getItem("vendorName") || "", 
      });
    } else if (role === "user") {
      setAuth({
        isLoggedIn: true,
        role: "user",
        name: localStorage.getItem("userName") || "",
      });
    }
  }, []);


  useEffect(() => {
    if (vendor?.businessName) {
      setAuth((prev) => ({
        ...prev,
        name: vendor.businessName,
      }));

      localStorage.setItem("vendorName", vendor.businessName);
    }
  }, [vendor]);

  const handleLogout = () => {
     
    logout();   
    logoutV(); 

    setAuth({ isLoggedIn: false, role: null, name: "" });


  };

  return (
    <nav className="app-navbar">
      <div className="app-navbar-container">

        <div className="logo">
          <Link to="/">
            <img src="/logo.png" alt="ServiceMelo Logo" className="logo-img" />
          </Link>
        </div>

        <ul className="app-nav-links">
          <li><Link to="/"><i className="bi bi-house-door"></i> Home</Link></li>
          <li><Link to="/about"><i className="bi bi-exclamation-circle"></i> About</Link></li>
          <li><Link to="/contact"><i className="bi bi-envelope"></i> Contact</Link></li>
          <li><Link to="/faq"><i className="bi bi-question-circle"></i> FAQ</Link></li>
        </ul>

        <div className="app-nav-auth">
          {!auth.isLoggedIn ? (
            <>
              <Link to="/user/login" className="user-box">
                <i className="fa-solid fa-arrow-right-to-bracket"></i>
                <span>User Login</span>
              </Link>

              <Link
                to="/vendor/login"
                className={`vendor-box ${isHome ? "home-vendor" : ""}`}
              >
                <i className="fa-solid fa-arrow-right-to-bracket"></i>
                <span>Vendor Login</span>
              </Link>
            </>
          ) : (
            <div className="auth-buttons">
              <Link
                to={auth.role === "vendor" ? "/vendor/dashboard" : "/user/profile"}
                className="auth-dashboard-link"
              >
                <i className="bi bi-briefcase"></i>
                <span className="welcome-text">
                  Welcome{auth.name ? `, ${auth.name}` : ""}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                className="btn btn-outline-danger btn-sm logout"
              >
                <i className="fa-solid fa-arrow-right-to-bracket"></i>
                <p>Logout</p>
              </button>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
