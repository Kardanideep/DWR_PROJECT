// import "./EditProfile.css";
// import Navbar from "../../../components/Navbar/Navbar";
// import Footer from "../../../components/Footer/Footer";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const EditProfile = () => {
//   const [formData, setFormData] = useState({
//     business_name: "abcd",
//     owner_name: "abcd",
//     email: "kardanideep1@gmail.com",
//     mobile: "9727927266",
//     city: "rajkot",
//     area: "rajkot",
//     address: "rajkot",
//     pincode: "360005",
//     landmark: "abc",
//     business_description: "abc",
//     services_offered: "abc",
//     current_password: "",
//     password: "",
//     password_confirmation: "",
//     categories: [ ],
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     navigate("/vendor/profile");
//   };

//   return (
//     <>
//       <Navbar />

//       <div className="ep-section">
//         <div className="ep-container">

//           <div className="ep-header">
//             <a href="/vendor/profile" className="ep-back-link">
//               <i className="fas fa-arrow-left"></i> Back to Profile
//             </a>
//             <h1 className="ep-title">Edit Business Profile</h1>
//           </div>

//           <form className="ep-form" onSubmit={handleSubmit}>

//             <div className="ep-cards">
//               <h2 className="ep-card-title">
//                 <i className="fas fa-building"></i> Business Information
//               </h2>

//               <div className="ep-field">
//                 <label>Business Name <span className="required">*</span></label>
//                 <input
//                   type="text"
//                   name="business_name"
//                   value={formData.business_name}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="ep-field">
//                 <label>Owner Name <span className="required">*</span></label>
//                 <input
//                   type="text"
//                   name="owner_name"
//                   value={formData.owner_name}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="ep-field">
//                 <label className="emaildis">
//                   <i className="fas fa-lock emaildislock"></i> Email Address
//                 </label>
//                 <input className="emaildisin" type="email" value={formData.email} disabled />
//                 <small className=" emaildisinsmall"><i className="fas fa-info-circle"></i>This field cannot be changed after registration.</small>
//               </div>

//               <div className="ep-field">
//                 <label>Mobile Number <span className="required">*</span></label>
//                 <input
//                   type="tel"
//                   name="mobile"
//                   value={formData.mobile}
//                   maxLength="10"
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="ep-field">
//                 <label>
//                   <i className="fas fa-th-large"></i> Service Categories
//                 </label>
//                 <div className="ep-readonly-box">
//                   {formData.categories.length > 0
//                     ? formData.categories.join(", ")
//                     : "No services added yet"}

//                 </div>
//               </div>

//               <div className="ep-field">
//                 <label className="emaildis">
//                   <i className="fas fa-lock emaildislock"></i> City
//                 </label>
//                 <input className="emaildisin" type="text" value={formData.city} disabled />
//                 <small className=" emaildisinsmall"><i className="fas fa-info-circle"></i>This field cannot be changed after registration.</small>
//               </div>

//               <div className="ep-field">
//                 <label>Area / Locality <span className="required">*</span></label>
//                 <input
//                   type="text"
//                   name="area"
//                   value={formData.area}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div className="ep-field">
//                 <label><i class="fas fa-map-marked-alt"></i> Full Address</label>
//                 <textarea
//                   name="address"
//                   rows="3"
//                   value={formData.address}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div className="ep-field">
//                 <label><i class="fas fa-mail-bulk"></i> Pincode</label>
//                 <input
//                   type="text"
//                   name="pincode"
//                   value={formData.pincode}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div className="ep-field">
//                 <label><i class="fas fa-map-signs"></i> Landmark</label>
//                 <input
//                   type="text"
//                   name="landmark"
//                   value={formData.landmark}
//                   onChange={handleChange}
//                 />
//                 <small className=" emaildisinsmall"><i className="fas fa-info-circle"></i> Helps customers find your location easily (e.g., "Near City Mall", "Opposite Railway Station").</small>
//               </div>

//               <div className="ep-field">
//                 <label>Business Description</label>
//                 <textarea
//                   name="business_description"
//                   rows="4"
//                   value={formData.business_description}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div className="ep-field">
//                 <label>Services Offered</label>
//                 <textarea
//                   name="services_offered"
//                   rows="4"
//                   value={formData.services_offered}
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             <div className="ep-cards">
//               <h2 className="ep-card-title">
//                 <i className="fas fa-key"></i> Change Password (Optional)
//               </h2>

//               <div className="ep-field">
//                 <label>Current Password</label>
//                 <input
//                   type="password"
//                   name="current_password"
//                   value={formData.current_password}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div className="ep-field">
//                 <label>New Password</label>
//                 <input
//                   type="password"
//                   name="password"
//                   value={formData.password}
//                   onChange={handleChange}
//                 />
//               </div>

//               <div className="ep-field">
//                 <label>Confirm New Password</label>
//                 <input
//                   type="password"
//                   name="password_confirmation"
//                   value={formData.password_confirmation}
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             <div className="ep-actions">
//               <button type="submit" className="ep-save-btn">
//                 <i className="fas fa-save"></i> Save Changes
//               </button>

//               <a href="/vendor/profile" className="ep-cancel-btn">
//                 <i className="fas fa-times"></i> Cancel
//               </a>
//             </div>
//           </form>
//         </div>
//       </div>
//       <Footer />
//    </>
//   );
// };

// export default EditProfile;

import "./EditProfile.css";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useVendor } from "../../../context/VendorContext";
import { useServices } from "../../../context/ServiceContext";

const EditProfile = () => { 
  const navigate = useNavigate();
  const { vendor,fetchVendorProfile } = useVendor();
  const { services } = useServices();
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    vendorId:"",
    business_name: "",
    owner_name: "",
    email: "",
    mobile: "",
    city: "",
    area: "",
    address: "",
    pincode: "",
    landmark: "",
    business_description: "",
    services_offered: "",
    current_password: "",
    password: "",
    password_confirmation: "",
    categories: [],
  });

  const [loading, setLoading] = useState(true);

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
    const data = vendor || JSON.parse(localStorage.getItem("vendorProfile"));

    if (!data) {
      navigate("/vendor/profile");
      return;
    }

    setFormData({
      vendorId:vendor.id,
      business_name: data.businessName || "",
      owner_name: data.ownerName || "",
      email: data.email || "",
      mobile: data.mobile || "",
      city: data.city || "",
      area: data.area || "",
      address: data.address || "",
      pincode: data.pincode || "",
      landmark: data.landmark || "",
      business_description: data.description || "",
      services_offered: data.servicesOffered || "",
      categories: data.categories || [],
      current_password: "",
      password: "",
      password_confirmation: "",
    });

    setLoading(false);
  }, [vendor, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("vendorToken");

    if (!token) {
      navigate("/vendor/login");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/vendor/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        // alert(data.message || "Update failed");
        setError(data.message || "Update failed");
        return;
      }

      // navigate("/vendor/profile");
      navigate("/vendor/profile", {
        state: {
          success: "Profile updated successfully",
        },
      });
      fetchVendorProfile();
    } catch (err) {
      // console.error("Update error", err);
      // alert("Server error. Please try again.");
      setError("Server error. Please try again.");
    }
  };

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

  return (
    <>
      <Navbar />

      {/* <div className="ep-section">
        <div className="ep-container">

          <div className="ep-header">
            <a href="/vendor/profile" className="ep-back-link">
              <i className="fas fa-arrow-left"></i> Back to Profile
            </a>
            <h1 className="ep-title">Edit Business Profile</h1>
          </div>

          <form className="ep-form" onSubmit={handleSubmit}>

           
            <div className="ep-cards">
              <h2 className="ep-card-title">
                <i className="fas fa-building"></i> Business Information
              </h2>

              <div className="ep-field">
                <label>Business Name *</label>
                <input
                  type="text"
                  name="business_name"
                  value={formData.business_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ep-field">
                <label>Owner Name *</label>
                <input
                  type="text"
                  name="owner_name"
                  value={formData.owner_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ep-field">
                <label>Email Address</label>
                <input type="email" value={formData.email} disabled />
              </div>

              <div className="ep-field">
                <label>Mobile Number *</label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ep-field">
                <label>City</label>
                <input type="text" value={formData.city} disabled />
              </div>

              <div className="ep-field">
                <label>Area *</label>
                <input
                  type="text"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ep-field">
                <label>Address</label>
                <textarea
                  name="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>Landmark</label>
                <input
                  type="text"
                  name="landmark"
                  value={formData.landmark}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>Business Description</label>
                <textarea
                  name="business_description"
                  rows="4"
                  value={formData.business_description}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>Services Offered</label>
                <textarea
                  name="services_offered"
                  rows="4"
                  value={formData.services_offered}
                  onChange={handleChange}
                />
              </div>
            </div>

          
            <div className="ep-cards">
              <h2 className="ep-card-title">
                <i className="fas fa-key"></i> Change Password (Optional)
              </h2>

              <div className="ep-field">
                <label>Current Password</label>
                <input
                  type="password"
                  name="current_password"
                  value={formData.current_password}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>New Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  name="password_confirmation"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                />
              </div>
            </div>

           
            <div className="ep-actions">
              <button type="submit" className="ep-save-btn">
                <i className="fas fa-save"></i> Save Changes
              </button>

              <a href="/vendor/profile" className="ep-cancel-btn">
                Cancel
              </a>
            </div>

          </form>
        </div>
      </div> */}

      <div className="ep-section">
        <div className="ep-container">
          <div className="ep-header">
            <a href="/vendor/profile" className="ep-back-link">
              <i className="fas fa-arrow-left"></i> Back to Profile
            </a>
            <h1 className="ep-title">Edit Business Profile</h1>
          </div>

          <form className="ep-form" onSubmit={handleSubmit}>
            <div className="ep-cards">
              <h2 className="ep-card-title">
                <i className="fas fa-building"></i> Business Information
              </h2>

              {error && <div className="alert alert-danger">{error}</div>}

              <div className="ep-field">
                <label>
                  Business Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="business_name"
                  value={formData.business_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ep-field">
                <label>
                  Owner Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="owner_name"
                  value={formData.owner_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ep-field">
                <label className="emaildis">
                  <i className="fas fa-lock emaildislock"></i> Email Address
                </label>
                <input
                  className="emaildisin"
                  type="email"
                  value={formData.email}
                  disabled
                />
                <small className="emaildisinsmall">
                  <i className="fas fa-info-circle"></i>
                  This field cannot be changed after registration.
                </small>
              </div>

              <div className="ep-field">
                <label>
                  Mobile Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  maxLength="10"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ep-field">
                <label>
                  <i className="fas fa-th-large"></i> Service Categories
                </label>
                <div className="ep-readonly-box">
                  {services.length > 0
                    ? services.map((s) => s.category.name).join(", ")
                    : "No services added yet"}
                </div>
              </div>

              <div className="ep-field">
                <label className="emaildis">
                  <i className="fas fa-lock emaildislock"></i> City
                </label>
                <input
                  className="emaildisin"
                  type="text"
                  value={formData.city}
                  disabled
                />
                <small className="emaildisinsmall">
                  <i className="fas fa-info-circle"></i>
                  This field cannot be changed after registration.
                </small>
              </div>

              <div className="ep-field">
                <label>
                  Area / Locality <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ep-field">
                <label>
                  <i className="fas fa-map-marked-alt"></i> Full Address
                </label>
                <textarea
                  name="address"
                  rows="3"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>
                  <i className="fas fa-mail-bulk"></i> Pincode
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>
                  <i className="fas fa-map-signs"></i> Landmark
                </label>
                <input
                  type="text"
                  name="landmark"
                  value={formData.landmark}
                  onChange={handleChange}
                />
                <small className="emaildisinsmall">
                  <i className="fas fa-info-circle"></i>
                  Helps customers find your location easily (e.g., "Near City
                  Mall", "Opposite Railway Station").
                </small>
              </div>

              <div className="ep-field">
                <label>Business Description</label>
                <textarea
                  name="business_description"
                  rows="4"
                  value={formData.business_description}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>Services Offered</label>
                <textarea
                  name="services_offered"
                  rows="4"
                  value={formData.services_offered}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="ep-cards">
              <h2 className="ep-card-title">
                <i className="fas fa-key"></i> Change Password (Optional)
              </h2>

              <div className="ep-field">
                <label>Current Password</label>
                <input
                  type="password"
                  name="current_password"
                  value={formData.current_password}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>New Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>Confirm New Password</label>
                <input
                  type="password"
                  name="password_confirmation"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="ep-actions">
              <button type="submit" className="ep-save-btn">
                <i className="fas fa-save"></i> Save Changes
              </button>

              <a href="/vendor/profile" className="ep-cancel-btn">
                <i className="fas fa-times"></i> Cancel
              </a>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default EditProfile;
