import { useEffect, useState } from "react";
import "./Profile.css";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import { useVendor } from "../../../context/VendorContext";
import { useNavigate, useLocation } from "react-router-dom";
import { useServices } from "../../../context/ServiceContext";

const Profile = () => {
  const { vendor, loading, error} = useVendor();
  const { services} = useServices();
  const location = useLocation();
  const navigate = useNavigate();
  const [success, setSuccess] = useState("");

  // console.log("loading ", loading)
  // console.log("vendor ", vendor)


  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState("");
  

  useEffect(() => {
    if (location.state?.success) {
      setSuccess(location.state.success);

      window.scrollTo({ top: 0, behavior: "smooth" });

      const timer = setTimeout(() => {
        setSuccess("");
        navigate(location.pathname, { replace: true });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [location, navigate]);

  // useEffect(() => {
  //   const fetchProfile = async () => {
  //     try {
  //       const token = localStorage.getItem("vendorToken");

  //       if (!token) {
  //         setError("Unauthorized. Please login again.");
  //         setLoading(false);
  //         return;
  //       }

  //       const res = await fetch("http://localhost:5000/vendor/profile", {
  //         method: "GET",
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       });

  //       if (!res.ok) {
  //         throw new Error("Failed to fetch profile");
  //       }

  //       const data = await res.json();

  //       setProfileData(data.vendor);

  //       setVendor(data.vendor);

  //       localStorage.setItem("vendorProfile", JSON.stringify(data.vendor));
  //     } catch (err) {
  //       setError(err.message || "Something went wrong");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchProfile();
  // }, [setVendor]);
// setProfileData(vendor);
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

  if (error) {
    return (
      <>
        <Navbar />
        <p
          style={{
            textAlign: "center",
            marginTop: "2rem",
            color: "red",
          }}
        >
          {error}
        </p>
        <Footer />
      </>
    );
  }

  if (!vendor) return navigate("/");

  // if (!profileData) return null;

    // const noLocation =
    //   !profileData.location ||
    //   Object.values(profileData.location).every((v) => !v);

  return (
    <>
      <Navbar />

      <div className="vp-section">
        <div className="vp-container">
          <div className="vp-header">
            <div>
              <a href="/vendor/dashboard" className="vp-back-link">
                <i className="fas fa-arrow-left"></i> Back to Dashboard
              </a>
              <h1 className="vp-title">My Business Profile</h1>
            </div>

            <a href="/vendor/profile/edit" className="vp-edit-btn">
              <i className="fas fa-edit"></i> Edit Profile
            </a>
          </div>

          {success && <div className="alert alert-success">{success}</div>}

          <div className="vp-status-wrap">
            <span className="vp-status-badge">
              <i className="fas fa-clock"></i> Account Status:{" "}
              <strong>{vendor.status}</strong>
            </span>
            <p className="vp-status-text">
              Your business is under review. You will be notified once approved
              by admin.
            </p>
          </div>

          <div className="vp-grid">
            <div className="vp-card vp-main-card">
              <h2 className="vp-card-title">
                <i className="fas fa-building"></i> Business Information
              </h2>

              <div className="vp-field">
                <label>Business Name</label>
                <p>{vendor.businessName || "-"}</p>
              </div>

              <div className="vp-field">
                <label>Owner Name</label>
                <p>{vendor.ownerName || "-"}</p>
              </div>

              <div className="vp-field">
                <label>
                  <i className="fas fa-lock"></i> Email Address (Cannot be
                  changed)
                </label>
                <p className="vp-email">{vendor.email}</p>
                <small className="war">
                  <i className="fa-solid fa-circle-exclamation war"></i> This
                  field cannot be changed after registration.
                </small>
              </div>

              <div className="vp-field">
                <label>Mobile Number</label>
                <p className="vp-mono">
                  {vendor.mobile || "Not provided"}
                </p>
              </div>

              <div className="vp-field">
                <label>Business Description</label>
                <div className="vp-box">
                  {vendor.description || "No description provided."}
                </div>
              </div>

              <div className="vp-field">
                <label>Services Offered</label>
                <div className="vp-box">
                  {vendor.servicesOffered || "No services listed."}
                </div>
              </div>
            </div>

            <div className="vp-sidebar">
              <div className="vp-card vp-category-card">
                <h3 className="vp-side-title">
                  <i className="fas fa-th-large"></i> Service Categories
                </h3>

                {/* {services?.length > 0 ? (
                  <div className="vp-category-list">
                    {services.categories.map((cat, i) => (
                      <div className="vp-category-item" key={i}>
                        <div className="vp-category-icon">
                          <i className="fas fa-bolt"></i>
                        </div>
                        <div className="vp-category-info">
                          <h4>{cat}</h4>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="vp-empty">No services added yet</p>
                )} */}
                {services.length > 0 ? (
                  services.map((service) => (
                    <div className="vp-category-item" key={service._id}>
                      <div className="vp-category-icon">
                        <i className="fas fa-bolt"></i>
                      </div>
                      <div className="vp-category-info">
                        <h4>{service.category.name}</h4>
                        <small>{service.name}</small>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="vp-empty">No services added yet</p>
                )}
              </div>

              <div className="vp-card vp-location-card">
                <h3 className="vp-side-title">
                  <i className="fas fa-map-marker-alt"></i> Location & Address
                </h3>

                {vendor.city && (
                  <div className="vp-location-item">
                    <span>City</span>
                    <p>{vendor.city}</p>
                  </div>
                )}

                {vendor.area && (
                  <div className="vp-location-item">
                    <span>Area / Locality</span>
                    <p>{vendor.area}</p>
                  </div>
                )}

                {vendor.address && (
                  <div className="vp-location-item">
                    <span>Full Address</span>
                    <p className="vp-address-text">{vendor.address}</p>
                  </div>
                )}

                {vendor.landmark && (
                  <div className="vp-location-item">
                    <span>Landmark</span>
                    <p>{vendor.landmark}</p>
                  </div>
                )}

                {vendor.pincode && (
                  <div className="vp-location-item">
                    <span>Pincode</span>
                    <p className="vp-mono">{vendor.pincode}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Profile;
