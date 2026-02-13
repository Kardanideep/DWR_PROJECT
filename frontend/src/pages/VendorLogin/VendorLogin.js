import { useState, useEffect } from "react";
import "./VendorLogin.css";
import Navbar from "../../components/Navbar/Navbar";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import { useVendor } from "../../context/VendorContext";

function VendorLogin() {
  const {setToken} = useVendor();
  const navigate = useNavigate();
  const location = useLocation();
  const [showAlert, setShowAlert] = useState(true);
  const [error, setError] = useState("");
  const [Alert, setAlert] = useState(true);

  const successMessage = location.state?.successMessage;

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/vendor/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        setAlert(true);
        return;
      } 

      localStorage.setItem("vendorToken", data.token);
      localStorage.setItem("vendorName", data.vendor.fullname); // or name
      localStorage.setItem("role", "vendor");
      setToken(data.token); 

      navigate("/vendor/profile");
    } catch (error) {
      setError("An error occurred. Please try again.");
      setAlert(true);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAlert(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />

      <div className="ven-login-pages">
        <div className="ven-login-cards">
          <h2 className="ven-login-titles">Vendor Login</h2>

          {successMessage && showAlert && (
            <div className="alert alert-success" role="alert">
              {successMessage}
            </div>
          )}

          {Alert && error && (
            <div className="alert alert-warning alert-dismissible fade show">
              {error}
              <button
                type="button"
                className="btn-close"
                onClick={() => setAlert(false)}
              />
            </div>
          )}

          <form className="ven-login-forms" onSubmit={handleSubmit}>
            <div className="form-groups">
              <label htmlFor="email">Email address*</label>
              <input
                type="email"
                name="email"
                required
                autoFocus
                className="form-control"
                onChange={handleChange}
              />
            </div>

            <div className="form-groups">
              <label htmlFor="password">Password*</label>
              <input
                type="password"
                name="password"
                required
                className="form-control"
                onChange={handleChange}
              />
            </div>

            <div className="form-groups form-check">
              <input
                type="checkbox"
                name="remember"
                className="form-check-input"
                onChange={handleChange}
              />
              <label className="form-check-label">Remember me</label>
            </div>

            <button type="submit" className="btn vens btn-success">
              Login
            </button>
          </form>

          <p className="registers-text">
            Don’t have an account?{" "}
            <Link to="/vendor/register" className="registers-link">
              Register here
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default VendorLogin;
