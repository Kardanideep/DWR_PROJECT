import "./Leads.css";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";

const Leads = () => {
  const statsData = {
    totalLeads: 100,
    totalSpent: "₹250000.00",
    callLeads: 0,
    whatsappLeads: 0,
    enquiryLeads: 0,
  };

  return (
    <>
      <Navbar />
      <div class="vendor-leads">
        <div class="vendor-container">
          <div class="vendor-leads-header">
            <a href="/vendor/dashboard" class="vendor-back-link">
              <i class="fas fa-arrow-left"></i> Back to Dashboard
            </a>
            <h1 class="vendor-leads-title">My Leads History</h1>
          </div>

          <div class="vendor-stats-grid">
            <div class="vendor-stat-card">
              <div class="stat-icon stat-icon-purple">
                <i class="fas fa-users"></i>
              </div>
              <h3 class="stat-value">{statsData.totalLeads}</h3>
              <p class="stat-label">Total Leads</p>
            </div>

            <div class="vendor-stat-card">
              <div class="stat-icon stat-icon-orange">
                <i class="fas fa-rupee-sign"></i>
              </div>
              <h3 class="stat-value">{statsData.totalSpent}</h3>
              <p class="stat-label">Total Spent</p>
            </div>

            <div class="vendor-stat-card">
              <div class="stat-icon stat-icon-blue">
                <i class="fas fa-phone"></i>
              </div>
              <h3 class="stat-value">{statsData.callLeads}</h3>
              <p class="stat-label">Call Leads</p>
            </div>

            <div class="vendor-stat-card">
              <div class="stat-icon stat-icon-whatsapp">
                <i class="fab fa-whatsapp"></i>
              </div>
              <h3 class="stat-value">{statsData.whatsappLeads}</h3>
              <p class="stat-label">WhatsApp Leads</p>
            </div>

            <div class="vendor-stat-card">
              <div class="stat-icon stat-icon-green">
                <i class="fas fa-envelope"></i>
              </div>
              <h3 class="stat-value">{statsData.enquiryLeads}</h3>
              <p class="stat-label">Enquiry Leads</p>
            </div>
          </div>

          <div class="vendor-leads-card">
            <h2 class="vendor-leads-subtitle">
              <i class="fas fa-list"></i> Lead History
            </h2>

            <div class="vendor-empty-state">
              <i class="fas fa-inbox"></i>
              <p class="">No leads yet</p>
              <p class="empty-desc">
                Leads will appear here when customers contact you
              </p>
            </div>
          </div>

          <div class="vendor-warning">
            <p>
              <i class="fas fa-exclamation-triangle"></i>
              <strong>Warning:</strong> Your wallet balance is ₹0. Please
              recharge to continue receiving leads.
            </p>
            <a href="/vendor/dashboard   " class="vendor-recharge-btn">
              <i class="fas fa-wallet"></i> Recharge Wallet
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Leads;
