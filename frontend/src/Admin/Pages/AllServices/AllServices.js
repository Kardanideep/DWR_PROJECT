import { useEffect, useState } from "react";
import "./AllServices.css";
import { useAdminServices } from "../../Context/AdminServicesContext";
import { Link } from "react-router-dom";

const AllServices = () => {
  const { services, fetchServices } = useAdminServices();
  const [selectedService, setSelectedService] = useState(null);

  const openModal = (service) => {
    setSelectedService(service);
  };

  useEffect(() => {
    if (!services.length) fetchServices();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?"))
      return;

    try {
      const token = localStorage.getItem("adminToken");
      // console.log("admintoken",token)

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

      fetchServices();
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.message);
    }
  };

  return (
    <div className="admSrv-page">
      <div className="dashboard-header">
        <h2>Service Management</h2>
        <p>Manage, edit and monitor all vendor services.</p>
      </div>

      <div className="admSrv-grid">
          <div className="heavySrv-grid">
            {services.map((service) => (
              <div key={service._id} className="heavySrv-panel">
                <div className="heavySrv-header">
                  <div className="heavySrv-title-group">
                    <h3>{service.name}</h3>
                  </div>
                  <span className={`heavySrv-badge ${service.status}`}>
                    {service.status === "active" ? "ACTIVE" : "INACTIVE"}
                  </span>
                </div>

                <div className="heavySrv-metrics">
                  <div className="heavySrv-metric">
                    <span className="heavySrv-metric-label">Business</span>
                    <span className="heavySrv-metric-value">
                      {service.vendor?.businessname || "—"}
                    </span>
                  </div>
                  <div className="heavySrv-metric-divider"></div>
                  <div className="heavySrv-metric">
                    <span className="heavySrv-metric-label">Category</span>
                    <span className="heavySrv-metric-value">
                      {service.category?.name || "—"}
                    </span>
                  </div>
                  <div className="heavySrv-metric-divider"></div>
                  <div className="heavySrv-metric">
                    <span className="heavySrv-metric-label">Lead Cost</span>
                    <span className="heavySrv-metric-value heavySrv-amount">
                      ₹{service.category?.leadCost?.toLocaleString() || "0"}
                    </span>
                  </div>
                </div>

                <div className="heavySrv-actions">
                  <button
                    className="heavySrv-action-view"
                    onClick={() => openModal(service)}
                  >
                    <span className="heavySrv-action-icon">
                      <i class="fa-solid fa-eye"></i>
                    </span>
                    View
                  </button>
                  <Link
                    to={`/admin/services/edit/${service._id}`}
                    onClick={(e) => e.stopPropagation()}
                    className="heavySrv-action-edit"
                  >
                    <span className="heavySrv-action-icon">✎</span>
                    Edit
                  </Link>
                  {/* <button
                    className="heavySrv-action-delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(service._id);
                    }}
                  >
                    <span className="heavySrv-action-icon">🗑</span>
                    Delete
                  </button> */}
                </div>
              </div>
            ))}
          </div>
      </div>

      {services.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">
            <i class="fa-solid fa-wrench"></i>
          </div>

          <h3>No Services Available</h3>
          <p>
            No services have been created yet. Vendors’ services will be listed
            here when available.
          </p>
        </div>
      )}

      {selectedService && (
        <div className="admSrv-modalOverlay">
          <div className="admSrv-modalContainer">
            <div
              className="admSrv-backdrop"
              onClick={() => setSelectedService(null)}
            ></div>

            <div className="admSrv-modal">
              <button
                className="admSrv-close"
                onClick={() => setSelectedService(null)}
              >
                ✕
              </button>

              {/* IMAGE PANEL */}
              <div
                className={`admSrv-images img-count-${Math.min(
                  selectedService.images?.length || 0,
                  5,
                )}`}
              >
                {selectedService.images?.slice(0, 5).map((img, i) => (
                  <div key={i} className="admSrv-imageCell">
                    <img src={img} alt={`${selectedService.name}`} />
                  </div>
                ))}
              </div>

              <div className="admSrv-content">
                <div className="admSrv-header">
                  <div>
                    <h2>{selectedService.name}</h2>
                    <span className="admSrv-badge">
                      {selectedService._id.slice(-6)}
                    </span>
                  </div>
                  <span className={`admSrv-status ${selectedService.status}`}>
                    {selectedService.status}
                  </span>
                </div>

                <div className="admSrv-infoGrid">
                  <div className="admSrv-infoItem">
                    <span className="admSrv-label">Business</span>
                    <span className="admSrv-value">
                      {selectedService.vendor?.businessname || "—"}
                    </span>
                    <span className="admSrv-sub">
                      Owner: {selectedService.vendor?.ownername || "—"}
                    </span>
                  </div>

                  <div className="admSrv-infoItem">
                    <span className="admSrv-label">Category</span>
                    <span className="admSrv-value">
                      {selectedService.category?.name || "—"}
                    </span>
                    <span className="admSrv-sub">
                      Lead: ₹
                      {selectedService.category?.leadCost?.toLocaleString() ||
                        "0"}
                    </span>
                  </div>

                  <div className="admSrv-infoItem">
                    <span className="admSrv-label">Review</span>
                    <span className="admSrv-value">
                      {selectedService.review || "No review"}
                    </span>
                    <span className="admSrv-sub">
                      {selectedService.rating || "0"} ★
                    </span>
                  </div>
                </div>

                <div className="admSrv-timeline">
                  <div className="admSrv-timelineItem">
                    <span className="admSrv-timelineDot"></span>
                    <span className="admSrv-timelineText">
                      Created{" "}
                      {new Date(selectedService.createdAt).toLocaleDateString(
                        "en-US",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </span>
                  </div>
                  <div className="admSrv-timelineItem">
                    <span className="admSrv-timelineDot"></span>
                    <span className="admSrv-timelineText">
                      Updated{" "}
                      {new Date(selectedService.updatedAt).toLocaleDateString(
                        "en-US",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        },
                      )}
                    </span>
                  </div>
                </div>

                <div className="admSrv-description">
                  <span className="admSrv-label">Description</span>
                  <div className="admSrv-descriptionContent">
                    <p className="admSrv-descriptionText">
                      {selectedService.description ||
                        "No description available"}
                    </p>
                  </div>
                </div>

                <div className="admSrv-actions">
                  <button
                    className="admSrv-delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(selectedService._id);
                      setSelectedService(null);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllServices;
