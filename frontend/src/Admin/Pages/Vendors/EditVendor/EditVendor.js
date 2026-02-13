import { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useAdminVendors } from "../../../Context/AdminVendorsContext";
import { useAdminServices } from "../../../Context/AdminServicesContext";

const EditProfile = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { vendors, fetchVendors } = useAdminVendors();
  const { services } = useAdminServices();

  const vendor = useMemo(() => {
    return vendors.find((v) => v._id === id);
  }, [vendors, id]);

  const vendorCategories = useMemo(() => {
    if (!services || !vendor) return [];

    const filtered = services.filter((s) => s.vendor?.vendorId === vendor._id);

    const names = filtered.map((s) => s.category?.name);

    return [...new Set(names)];
  }, [services, vendor]);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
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
    status: "",
  });

  useEffect(() => {
    if (error) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      const timer = setTimeout(() => setError(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  useEffect(() => {
    if (!vendors.length) fetchVendors();
  }, [vendors]);

  useEffect(() => {
    if (!vendor) return;

    setFormData({
      business_name: vendor.businessname || "",
      owner_name: vendor.ownername || "",
      email: vendor.email || "",
      mobile: vendor.number || "",
      city: vendor.city || "",
      area: vendor.area || "",
      address: vendor.address || "",
      pincode: vendor.pincode || "",
      landmark: vendor.landmark || "",
      business_description: vendor.business_description || "",
      services_offered: vendor.services_offered || "",
      categories: vendor.categories || [],
      status: vendor.status || "",
      current_password: "",
      password: "",
      password_confirmation: "",
    });

    setLoading(false);
  }, [vendor]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const adminToken = localStorage.getItem("adminToken");

    try {
      const payload = {
        ...formData,
        vendorId: id,
      };

      const res = await fetch("http://localhost:5000/vendor/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Update failed");
        return;
      }

      navigate(`/admin/vendors/view/${id}`, {
        state: { success: "Vendor updated successfully" },
      });
      fetchVendors();
    } catch (err) {
      setError("Server error. Please try again.");
    }
  };

  if (loading) {
    return (
      <>
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          Loading profile...
        </p>
      </>
    );
  }

  if (!vendor) {
    return <p style={{ textAlign: "center" }}>Vendor not found</p>;
  }

  return (
    <>
      <div className="ep-section">
        <div className="ep-container">
          <div className="ep-header">
            <a href={`/admin/vendors/view/${id}`} className="ep-back-link">
              <i className="fas fa-arrow-left"></i> Back
            </a>
          </div>


          <form className="ep-form" onSubmit={handleSubmit}>
            <div className="ep-cards">
              <h2 className="ep-card-title">
                <i className="fas fa-building"></i>   Vendor Business Information
              </h2>

              {error && <div className="alert alert-danger">{error}</div>}

              <div className="ep-field">
                <label>Business Name</label>
                <input
                  type="text"
                  name="business_name"
                  value={formData.business_name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ep-field">
                <label>Owner Name</label>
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
                <label>Mobile Number</label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="ep-field">
                <label>Service Categories</label>
                <div className="ep-readonly-box">
                  {vendorCategories.length > 0
                    ? vendorCategories.join(", ")
                    : "No services added yet"}
                </div>
              </div>

              <div className="ep-field">
                <label>status</label>
                <input
                  type="text"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                />
              </div>

              <div className="ep-field">
                <label>City</label>
                <input type="text" value={formData.city} disabled />
              </div>

              <div className="ep-field">
                <label>Area</label>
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

            {/* <div className="ep-cards">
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
            </div> */}

            <div className="ep-actions">
              <button type="submit" className="ep-save-btn">
                <i className="fas fa-save"></i> Save Changes
              </button>

              <a href={`/admin/vendors/view/${id}`} className="ep-cancel-btn">
                <i className="fas fa-times"></i> Cancel
              </a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditProfile;
