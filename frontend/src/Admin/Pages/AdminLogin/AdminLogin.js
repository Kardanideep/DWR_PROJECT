import { useState } from "react";
import "./AdminLogin.css";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }


      localStorage.setItem("admin", JSON.stringify(data.admin));
      localStorage.setItem("adminToken", data.token);

      
      navigate("/admin/dashboard");

    } catch (err) {
      console.log(err);
      setError("Server error");
    }
  };

  return (
    <div className="admin-login-page">
   
      <div className="admin-login-left">
        <div className="admin-brand">
          <h1>
            <i className="fa-solid fa-unlock-keyhole"></i> ADMIN PANEL
          </h1>
          <p>Secure Management Dashboard</p>
        </div>
      </div>

     
      <div className="admin-login-right">
        <div className="admin-login-card">

          <h2 className="admin-login-title">Sign In</h2>

          {error && <div className="admin-error">{error}</div>}

          <form onSubmit={handleSubmit}>

 
            <div className="admin-field">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            
            <div className="admin-field">
              <label>Password</label>

              <div className="admin-pass-wrapper">
                <input
                  type={showPass ? "text" : "password"}
                  name="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <span
                  className="admin-pass-toggle"
                  onClick={() => setShowPass(!showPass)}
                >
                  {showPass ? "Hide" : "Show"}
                </span>
              </div>
            </div>

         
            <div className="admin-options">
              <label>
                <input type="checkbox" /> Remember me
              </label>
            </div>

           
            <button type="submit" className="admin-login-btn">
              Secure Login
            </button>
          </form>

          <div className="admin-footer">
            <small>Authorized access only • Admin Area</small>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
