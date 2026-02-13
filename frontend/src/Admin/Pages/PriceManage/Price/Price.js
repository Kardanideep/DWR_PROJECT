import "./Price.css";
import { useAdminVendors } from "../../../Context/AdminVendorsContext";
import { useAdminServices } from "../../../Context/AdminServicesContext";
import { Link } from "react-router-dom";


const Price = () => {
  const { vendors, loadingVendors } = useAdminVendors();
  const { services } = useAdminServices();

  const getVendorCategories = (vendorId) => {
    if (!services) return [];

    const filtered = services.filter((s) => s.vendor?.vendorId === vendorId);

    const names = filtered.map((s) => s.category?.name);

    return [...new Set(names)];
  };

  return (
    <>
    <div className="price-page">
      <div className="dashboard-header">
        <h2>Pricing Overview</h2>
        <p>
          Track service pricing, vendor rates and overall revenue insights in
          one place.
        </p>
      </div>

      {!loadingVendors && services.length > 0 && (
        <div className="price-card-grid">
          {vendors.map((vendor, index) => {
            const vendorCategories = getVendorCategories(vendor._id);

            return (
              <Link to={`/admin/price/${vendor._id}`} className="price-card-link">
              <div className="price-card" key={vendor._id}>
                <div className="price-card-header">
                  <div className="vendor-avatar">
                    {vendor.ownername?.charAt(0)}
                  </div>

                  <div className="vendor-info">
                    <h3>{vendor.ownername}</h3>
                    <span className="vendor-id">Vendor #{index + 1}</span>
                  </div>

                  <div className="service-count">{vendorCategories.length}</div>
                </div>

                <div className="price-divider"></div>
                <div className="price-card-body">
                  <div className="wallet-box">
                    <span className="wallet-label">Wallet Balance - </span>

                    <h2
                      className={`wallet-amount ${
                        !vendor.walletAmount ? "wallet-zero" : ""
                      }`}
                    >
                      {vendor.walletAmount
                        ? `₹ ${vendor.walletAmount}`
                        : "No Balance"}
                    </h2>
                  </div>
                </div>
              </div>
              </Link>
            );
          })}
        </div>
      )}

      {services.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">
            <i className="fa-solid fa-money-bill-wave"></i>
          </div>

          <h3>No Service Pricing Found</h3>
          <p>
            Vendors haven’t created any services yet. Pricing details will
            appear once services are added.
          </p>
        </div>
      )}
      </div>
    </>
  );
};

export default Price;
