import { useState, useEffect } from "react";
import "./UserRegister.css";
import Navbar from "../../components/Navbar/Navbar";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

function UserRegister() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [Alert, setAlert] = useState(true);

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    mobile: "",
    city: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setAlert(true);
      setFormData((prev) => ({
        ...prev,
        password: "",
        confirmPassword: "",
      }));
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname: formData.fullname,
          email: formData.email,
          mobile: formData.mobile,
          city: formData.city,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        }),
      });

      const data = await res.json();

      // console.log(data.message);

      if (!res.ok) {
        setError(data.message || "Registration failed");
        setAlert(true);
        return;
      }

      navigate("/user/otp", {
        state: {
          successMessage: "Registration successful. Please enter the OTP sent to your email to verify your account.",
          email:formData.email
        },
      });
    } catch (error) {
      setError("An error occurred. Please try again.");
      setAlert(true);
    }
  };

  useEffect(() => {
    if (error && Alert) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [error, Alert]);

  return (
    <>
      <Navbar />

      <div className="registers-page">
        <div className="registers-card">
          <h2 className="registers-title">User Registration</h2>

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

          <form className="registers-form" onSubmit={handleSubmit}>
            <div className="form-groups">
              <label htmlFor="fullname">Full Name*</label>
              <input
                type="text"
                name="fullname"
                required
                autoFocus
                className="form-control"
                onChange={handleChange}
              />
            </div>
            <div class="invalid-feedback">Please choose a username.</div>

            <div className="form-groups">
              <label htmlFor="email">Email address*</label>
              <input
                type="email"
                name="email"
                required
                className="form-control"
                onChange={handleChange}
              />
            </div>

            <div className="form-groups">
              <label htmlFor="mobile">Mobile Number*</label>
              <input
                type="tel"
                name="mobile"
                required
                className="form-control"
                onChange={handleChange}
              />
            </div>

            <div className="form-groups">
              <label htmlFor="city">City*</label>
              <input
                type="text"
                name="city"
                required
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
                minLength={8}
                className="form-control"
                value={formData.password}
                onChange={handleChange}
              />
              <small className="form-text text-muted">
                Minimum 8 characters
              </small>
            </div>

            <div className="form-groups">
              <label htmlFor="confirmPassword">Confirm Password*</label>
              <input
                type="password"
                name="confirmPassword"
                required
                className="form-control"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="user-registers-btn user btn btn-primary"
            >
              Register
            </button>

            <p className="registers-text user">
              Already have an account?{" "}
              <Link to="/user/login" className="registers-link">
                Login here
              </Link>
            </p>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default UserRegister;
