import { useState, useEffect } from "react";
import "./VendorRegister.css";
import Navbar from "../../components/Navbar/Navbar";
import { Link, useNavigate } from "react-router-dom";
import Footer from "../../components/Footer/Footer";

function VendorRegister() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [Alert, setAlert] = useState(true);

  const [formData, setFormData] = useState({
    businessname: "",
    ownername: "",
    email: "",
    number: "",
    city: "",
    area: "",
    password: "",
    confirmPassword: "",
    agree: false,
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

    if (!formData.agree) {
      setError("You must agree to the Terms and Conditions");
      setAlert(true);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setAlert(true);
      setFormData({
        ...formData,
        password: "",
        confirmPassword: "",
      });
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/vendor/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          businessname: formData.businessname,
          ownername: formData.ownername,
          email: formData.email,
          number: formData.number,
          city: formData.city,
          area: formData.area,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed");
        setAlert(true);
        return;
      }

      navigate("/vendor/otp", {
        state: {
          successMessage: "Registration successful. Please enter the OTP sent to your email to verify your account.",
          email:formData.email
        },
      });
    } catch (err) {
      setError("Server not reachable");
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

      <div className="ven-registers-page">
        <div className="ven-registers-card">
          <h2 className="ven-registers-title">Vendor Registration</h2>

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

          <form className="ven-registers-form" onSubmit={handleSubmit}>
            <div className="row">
              <div className="form-groups col-md-6">
                <label htmlFor="businessname">Business Name*</label>
                <input
                  type="text"
                  name="businessname"
                  required
                  className="form-control"
                  onChange={handleChange}
                />
              </div>

              <div className="form-groups col-md-6">
                <label htmlFor="ownername">Owner Name*</label>
                <input
                  type="text"
                  name="ownername"
                  required
                  autoFocus
                  className="form-control"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="row">
              <div className="form-groups col-md-6">
                <label htmlFor="email">Business Email*</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="form-control"
                  onChange={handleChange}
                />
              </div>

              <div className="form-groups col-md-6">
                <label htmlFor="number">Mobile Number*</label>
                <input
                  type="tel"
                  name="number"
                  required
                  className="form-control"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="row">
              <div className="form-groups col-md-6">
                <label htmlFor="city">City*</label>
                <input
                  type="text"
                  name="city"
                  required
                  className="form-control"
                  onChange={handleChange}
                />
              </div>

              <div className="form-groups col-md-6">
                <label htmlFor="area">Area / Locality*</label>
                <input
                  type="text"
                  name="area"
                  required
                  className="form-control"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="row">
              <div className="form-groups col-md-6">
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

              <div className="form-groups col-md-6">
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
            </div>

            <div className="form-groups check">
              <div className="form-checks">
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="agree"
                  onChange={handleChange}
                />
                <label className="form-check-label">
                  I agree to the{" "}
                  <Link to="/terms" className="register-link">
                    Terms and Conditions
                  </Link>
                  *
                </label>
              </div>
            </div>

            <button type="submit" className="btn btn-success">
              Register as Vendor
            </button>
          </form>

          <p className="registers-text">
            Already have an account?{" "}
            <Link to="/vendor/login" className="register-link">
              Login here
            </Link>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default VendorRegister;
