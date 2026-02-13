import { useState, useEffect } from "react";
import "./UserLogin.css";
import Navbar from "../../components/Navbar/Navbar";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import { useUser } from "../../context/UserContext";

function UserLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState("");
  const [Alert, setAlert] = useState(true);
  const { refreshUser } = useUser();

  const [showAlert, setShowAlert] = useState(true);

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
      const res = await fetch("http://localhost:5000/user/login", {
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

      localStorage.setItem("userToken", data.token);
      localStorage.setItem("userName", data.user.fullname); // or name
      localStorage.setItem("role", "user");
      await refreshUser(); 

      navigate("/user/profile");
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

      <div className="login-pages">
        <div className="login-cards">
          <h2 className="login-titles">User Login</h2>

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

          <form className="login-forms" onSubmit={handleSubmit}>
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

            <button type="submit" className="btn logins btn-primary">
              Login
            </button>
          </form>

          <p className="registers-text">
            Don’t have an account?{" "}
            <Link to="/user/register" className="registers-link">
              Register here
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default UserLogin;
