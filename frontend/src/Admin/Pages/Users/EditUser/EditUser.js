// import "./EditProfile.css";
import { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAdminUsers } from "../../../Context/AdminUsersContext";

const EditUser = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { users, fetchUsers } = useAdminUsers();

 
  const user = useMemo(() => {
    return users.find((u) => u._id === id);
  }, [users, id]);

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
    if (!users.length) fetchUsers();
  }, []);

 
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

  if (!user) return <p>Loading...</p>;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const adminToken = localStorage.getItem("adminToken");
    console.log("admintoken", adminToken)

    try {
      const payload = {
        ...formData,
        userId: id, 
      };

      const res = await fetch("http://localhost:5000/user/profile", {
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

      navigate(`/admin/users/view/${id}`);
      fetchUsers();
    } catch (err) {
      setError("Server error");
    }
  };

  return (
    <main className="edit-profile-page">
      <section className="edit-profile-wrapper">
        <article className="edit-profile-card">
          <header className="deep">
            <h4>Edit User Profile</h4>
          </header>

          <div className="edit-profile-body">
            <form onSubmit={handleSubmit}>
              {error && <div className="alert alert-danger">{error}</div>}

              <div className="form-group">
                <label className="deep1">Full Name *</label>
                <input
                  type="text"
                  name="fullname"
                  value={formData.fullname}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="deep1">Email</label>
                <input type="email" value={formData.email} disabled />
              </div>

              <div className="form-group">
                <label className="deep1">Mobile *</label>
                <input
                  type="text"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="deep1">City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="edit-profile-actions">
                <button type="submit" className="btn-primary">
                  Update User
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => navigate(-1)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </article>
      </section>
    </main>
  );
};

export default EditUser;
