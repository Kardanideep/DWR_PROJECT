import "./Dashboard.css";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import { useVendor } from "../../../context/VendorContext";
import { useServices } from "../../../context/ServiceContext";

const Dashboard = () => {
  const { vendor } = useVendor();
  const { services } = useServices();
  const data = vendor || JSON.parse(localStorage.getItem("vendorProfile"));

  if (!data) {
    return (
      <>
        <Navbar />
        <p style={{ textAlign: "center", marginTop: "2rem" }}>
          Loading dashboard...
        </p>
        <Footer />
      </>
    );
  }
  return (
    <>
      <Navbar />

      <div className="vd-dashboard">
        <div className="vd-container">
          <div className="vd-approval-banner">
            <div className="vd-approval-content">
              <div className="vd-approval-icon">
                <i className="fas fa-clock"></i>
              </div>
              <div>
                <h2 className="vd-title">
                  🟡 Your Account is Under Admin Review
                </h2>
                <p className="vd-text">
                  Once approved, your business will appear on Service Melo and
                  you can start receiving leads. This typically takes 24-48
                  hours.
                </p>
              </div>
            </div>
          </div>

          <div className="vd-grid">
            <div className="vd-card vd-center">
              <div className="vd-icon vd-blue">
                <i className="fas fa-store"></i>
              </div>
              <h3>My Business Profile</h3>
              <p>View and edit your business details</p>
              <a href="/vendor/profile" className="vd-btn vd-primary">
                <i className="fas fa-eye"></i> View Profile
              </a>
            </div>

            <div className="vd-card vd-center vd-disabled">
              <div className="vd-icon vd-gray">
                <i className="fas fa-wallet"></i>
              </div>
              <h3>My Wallet</h3>
              <p>Available after approval</p>
              <button disabled className="vd-btn vd-lock">
                <i className="fas fa-lock"></i> Locked
              </button>
            </div>

            <div className="vd-card vd-center vd-disabled">
              <div className="vd-icon vd-gray">
                <i className="fas fa-file-invoice-dollar"></i>
              </div>
              <h3>My Invoices</h3>
              <p>Available after approval</p>
              <button disabled className="vd-btn vd-lock">
                <i className="fas fa-lock"></i> Locked
              </button>
            </div>

            <div className="vd-card vd-center">
              <div className="vd-icon vd-orange">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>My Leads</h3>
              <p>View all customer enquiries</p>
              <a href="/vendor/leads" className="vd-btn vd-orange">
                <i className="fas fa-users"></i> View Leads
              </a>
            </div>

            <div className="vd-card vd-center">
              <div className="vd-icon vd-purple">
                <i className="fas fa-concierge-bell"></i>
              </div>
              <h3>My Services</h3>
              <p>Manage your service offerings</p>
              <a href="/vendor/services" className="vd-btn vd-gradient">
                <i className="fas fa-list"></i> View Services
              </a>
            </div>

            <div className="vd-card vd-center">
              <div className="vd-icon vd-orange">
                <i className="fas fa-clock"></i>
              </div>
              <h3 className="vd-status">Status: {data.status || "Pending"}</h3>
              <p>
                {" "}
                Account registered on {new Date(data.createdAt).toDateString()}
              </p>
            </div>
          </div>

          <div className="vd-card vd-info-card">
            <h3>
              <i className="fas fa-info-circle"></i> Business Information
            </h3>

            <div className="vd-info-grid">
              <div>
                <span>Business Name</span>
                <p>{data.businessName}</p>
              </div>
              <div>
                <span>Categories</span>
                <p>
                  {[...new Set(services.map((s) => s.category?.name))]
                    .filter(Boolean)
                    .map((cat, index) => (
                      <span key={index} className="deepser">
                        {cat}
                        <br />
                      </span>
                    )) || "No services added yet"}
                </p>
              </div>
              <div>
                <span>Location</span>
                <p>
                  {data.city}
                  {data.area && `, ${data.area}`}
                </p>
              </div>
              <div>
                <span>Mobile</span>
                <p className="vd-mono">{data.mobile}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Dashboard;
