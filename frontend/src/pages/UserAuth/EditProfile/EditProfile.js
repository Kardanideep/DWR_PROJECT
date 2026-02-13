// import "./EditProfile.css";
// import Navbar from "../../../components/Navbar/Navbar";
// import Footer from "../../../components/Footer/Footer";

// const EditProfile = () => {
//   // temporary static data
//   const userData = {
//     fullName: "deep patel",
//     email: "deep@gmail.com",
//     mobile: "00000000000",
//     city: "Rajkot",
//   };

//   return (
//     <>
//       <Navbar />

//       <main className="edit-profile-page">
//         <section className="edit-profile-wrapper">
//           <article className="edit-profile-card">

//             <header className="deep">
//               <h4>Edit Profile</h4>
//             </header>

//             <div className="edit-profile-body">
//               <form>

//                 <div className="form-group">
//                   <label htmlFor="name" className="deep1">Full Name *</label>
//                   <input
//                     type="text"
//                     id="name"
//                     defaultValue={userData.fullName}
//                     required
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="email" className="deep1">Email Address</label>
//                   <input
//                     type="email"
//                     id="email"
//                     defaultValue={userData.email}
//                     disabled
//                   />
//                   <small>Email cannot be changed</small>
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="mobile" className="deep1">Mobile Number *</label>
//                   <input
//                     type="text"
//                     id="mobile"
//                     defaultValue={userData.mobile}
//                     required
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="city" className="deep1">City *</label>
//                   <input
//                     type="text"
//                     id="city"
//                     defaultValue={userData.city}
//                     required
//                   />
//                 </div>

//                 <hr />

//                 <h5 className="password-title">Change Password (Optional)</h5>

//                 <div className="form-group">
//                   <label htmlFor="current_password" className="deep1">Current Password</label>
//                   <input type="password" id="current_password" />
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="new_password" className="deep1">New Password</label>
//                   <input type="password" id="new_password" />
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="confirm_password" className="deep1">
//                     Confirm New Password
//                   </label>
//                   <input type="password" id="confirm_password" />
//                 </div>

//                 <div className="edit-profile-actions">
//                   <button type="submit" className="btn-primary">
//                     Update Profile
//                   </button>
//                   <a href="/user/profile" className="btn-secondary">
//                     Cancel
//                   </a>
//                 </div>

//               </form>
//             </div>

//           </article>
//         </section>
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default EditProfile;
import "./EditProfile.css";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../../context/UserContext";

const EditProfile = () => {
  const navigate = useNavigate();
  const { user, loading, refreshUser } = useUser();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    mobile: "",
    city: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (error) {
      window.scrollTo({ top: 0, behavior: "smooth" });

      const timer = setTimeout(() => {
        setError("");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [error]);

  useEffect(() => {
    if (!user) return;

    setFormData({
      fullname: user.fullname || "",
      email: user.email || "",
      mobile: user.mobile || "",
      city: user.city || "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  }, [user]);

  if (loading) {
    return (
      <>
        <Navbar />
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          Loading profile...
        </p>
        <Footer />
      </>
    );
  }

  if (!user) {
    navigate("/user/login");
    return null;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const token = localStorage.getItem("userToken");
    if (!token) {
      navigate("/user/login");
      return;
    }

    const payload = { ...formData };
    if (
      !payload.currentPassword &&
      !payload.newPassword &&
      !payload.confirmPassword
    ) {
      delete payload.currentPassword;
      delete payload.newPassword;
      delete payload.confirmPassword;
    }

    try {
      const res = await fetch("http://localhost:5000/user/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Update failed");
        return;
      }

      await refreshUser();
      localStorage.setItem("userName", data.user.fullname);
      navigate("/user/profile", {
        state: {
          success: "Profile updated successfully",
        },
      });
    } catch (err) {
      setError("Server error. Please try again.");
    }
  };

  return (
    <>
      <Navbar />

      <main className="edit-profile-page">
        <section className="edit-profile-wrapper">
          <article className="edit-profile-card">
            <header className="deep">
              <h4>Edit Profile</h4>
            </header>

            <div className="edit-profile-body">
              <form onSubmit={handleSubmit}>
                {error && <div className="alert alert-danger">{error}</div>}

                <div className="form-group">
                  <label htmlFor="fullname" className="deep1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullname"
                    name="fullname"
                    value={formData.fullname}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="deep1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    disabled
                  />
                  <small>Email cannot be changed</small>
                </div>

                <div className="form-group">
                  <label htmlFor="mobile" className="deep1">
                    Mobile Number *
                  </label>
                  <input
                    type="text"
                    id="mobile"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="city" className="deep1">
                    City *
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <hr />

                <h5 className="password-title">Change Password (Optional)</h5>

                <div className="form-group">
                  <label htmlFor="current_password" className="deep1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    id="currentPassword"
                    name="currentPassword"
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password" className="deep1">
                    New Password
                  </label>
                  <input
                    type="password"
                    id="newPassword"
                    name="newPassword"
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password_confirmation" className="deep1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    onChange={handleChange}
                  />
                </div>

                <div className="edit-profile-actions">
                  <button type="submit" className="btn-primary">
                    Update Profile
                  </button>
                  <a href="/user/profile" className="btn-secondary">
                    Cancel
                  </a>
                </div>
              </form>
            </div>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default EditProfile;
