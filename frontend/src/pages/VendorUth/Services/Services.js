import Footer from "../../../components/Footer/Footer";
import Navbar from "../../../components/Navbar/Navbar";
import "./Services.css";
import { Link } from "react-router-dom";
import { useServices } from "../../../context/ServiceContext";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Services = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [success, setSuccess] = useState("");
  const [msg, setMsg] = useState("");
  const { services, loading } = useServices();
  const [service, setService] = useState([]);
  const { fetchServices } = useServices();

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

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="vs-container">Loading services...</div>
        <Footer />
      </>
    );
  }

  // const handleToggle = (id) => {

  //     try {
  //       const token = localStorage.getItem("vendorToken");

  //       // optimistic UI update
  //       fetchServices((prev) =>
  //         prev.map((s) =>
  //           s._id === id
  //             ? {
  //                 ...s,
  //                 status: s.status === "active" ? "inactive" : "active",
  //               }
  //             : s,
  //         ),
  //       );

  //       // backend call (recommended)
  //       await fetch(`http://localhost:5000/service/toggle/${id}`, {
  //         method: "PUT",
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           status: currentStatus === "active" ? "inactive" : "active",
  //         }),
  //       });

  //       await fetchServices();
  //     } catch (error) {
  //       console.error("Toggle error:", error);
  //       alert("Failed to update service status");
  //     }
  //   };
  const handleToggle = async (id) => {
    try {
      const token = localStorage.getItem("vendorToken");
      console.log(token);

      const res = await fetch(`http://localhost:5000/service/toggle/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update status");
      }

      setMsg(
      data.status === "active"
        ? "Service enabled successfully!"
        : "Service disabled successfully!"
    );

    setTimeout(() => setMsg(""), 5000);

      await fetchServices(); // refresh UI
    
    } catch (error) {
      console.error("Toggle error:", error);
      alert("Failed to update service status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?"))
      return;

    try {
      const token = localStorage.getItem("vendorToken");

      const res = await fetch(`http://localhost:5000/service/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to delete service");
      }

      // remove service from UI (IMPORTANT)
      setService((prev) => prev.filter((s) => s._id !== id));
      await fetchServices();
      setMsg("Service deleted successfully ");
      setTimeout(() => {
        setMsg("");
      }, 3000);
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.message);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);

    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <>
      <Navbar />
      <div className="vs-container">
        <div className="vs-headers">
          <div>
            <h1 className="vs-title">
              <i className="fas fa-concierge-bell"></i> My Services
            </h1>
            <p className="vs-subtitle">Manage all your service offerings</p>
          </div>

          <Link to="/vendor/services/create" className="vs-add-btn">
            <i className="fas fa-plus-circle"></i> Add New Service
          </Link>
        </div>

        {success && <div className="alert alert-success">{success}</div>}
        {msg && <div className="alert alert-success">{msg}</div>}

        <div className="vs-table-wrapper">
          {services && services.length > 0 ? (
            <table className="vs-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th className="service-th">Service Name</th>
                  <th className="category-th">Category</th>
                  <th>Status</th>
                  <th>Added On</th>
                  <th className="vs-text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {services.map((service, index) => (
                  <tr key={service.id}>
                    <td>{index + 1}</td>

                    <td>
                      <strong>{service.name}</strong>
                    </td>

                    <td>
                      <span className="vs-badge-category">
                        {service.category.name}
                      </span>
                    </td>

                    <td>
                      {/* <span className="vs-badge-active-deep">
                        <i className="fas fa-check-circle"></i>
                        {service.status}
                      </span> */}
                      <span
                        className={`vs-badgedeep ${
                          service.status === "active" ? "active" : "inactive"
                        }`}
                      >
                        <i
                          className={`fas ${
                            service.status === "active"
                              ? "fa-check-circle"
                              : "fa-times-circle"
                          }`}
                        ></i>
                        {service.status}
                      </span>
                    </td>

                    {/* <td>{service.date}</td> */}
                    <td>{formatDate(service.createdAt)}</td>

                    <td className="vs-text-center">
                      <Link
                        to={`/vendor/services/${service._id}/edit`}
                        className="vs-btn vs-btn-edit"
                      >
                        <i className="fas fa-edit"></i> Edit
                      </Link>

                      {/* <button
                        className="vs-btn vs-btn-toggle"
                        onClick={() => handleToggle(service._id)}
                      >
                        <i className="fas fa-toggle-on"></i> Disable
                      </button> */}
                      <button
                        className={`vs-btn vs-btn-toggle ${
                          service.status === "active" ? "enabled" : "disabled"
                        }`}
                        onClick={() =>
                          handleToggle(service._id, service.status)
                        }
                      >
                        <i
                          className={`fas ${
                            service.status === "active"
                              ? "fa-toggle-on"
                              : "fa-toggle-off"
                          }`}
                        ></i>
                        {service.status === "active" ? " Disable" : " Enable"}
                      </button>

                      <button
                        className="vs-btn vs-btn-delete"
                        onClick={() => handleDelete(service._id)}
                      >
                        <i className="fas fa-trash-alt"></i> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="services-table">
              <div className="empty-state">
                <i className="fas fa-concierge-bell"></i>
                <h3>No Services Yet</h3>
                <p>
                  You haven't added any services. Start by adding your first
                  service!
                </p>
                <a href="/vendor/services/create" className="add-service">
                  <i className="fas fa-plus-circle"></i> Add Your First Service
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Services;
