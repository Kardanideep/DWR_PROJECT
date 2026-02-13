import { useParams } from "react-router-dom";
import { useMemo, useState, useEffect } from "react";
import { useAdminVendors } from "../../../Context/AdminVendorsContext";
import { useAdminServices } from "../../../Context/AdminServicesContext";
import "./PriceDetails.css";

const PriceDetails = () => {
  const { id } = useParams();

  const { vendors } = useAdminVendors();
  const { services, fetchServices } = useAdminServices();

  const [wallet, setWallet] = useState(0);
  const [selectedServices, setSelectedServices] = useState([]);

  const [paymentFilter, setPaymentFilter] = useState("pending");

  const vendor = useMemo(() => {
    return vendors.find((v) => v._id === id);
  }, [vendors, id]);

  const vendorServices = useMemo(() => {
    if (!services) return [];
    return services.filter((s) => s.vendor?.vendorId === id);
  }, [services, id]); 

  useEffect(() => {
    setWallet(vendor?.walletAmount ?? 550);
  }, [vendor]);

  const filteredServices = useMemo(() => {
    if (paymentFilter === "pending") {
      return vendorServices.filter(
        (s) =>
          s.payment?.status === "pending" || s.payment?.status === "failed",
      );
    }

    if (paymentFilter === "success") {
      return vendorServices.filter((s) => s.payment?.status === "success");
    }

    return vendorServices;
  }, [vendorServices, paymentFilter]);

  const toggleServiceSelection = (serviceId) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((i) => i !== serviceId)
        : [...prev, serviceId],
    );
  };

  
  const totalLeadCost = useMemo(() => {
    return vendorServices
      .filter(
        (s) =>
          (s.payment?.status === "pending" || s.payment?.status === "failed") &&
          selectedServices.includes(s._id),
      )
      .reduce((sum, s) => sum + (s.category?.leadCost ?? 0), 0);
  }, [vendorServices, selectedServices]);

  const canDeduct = wallet >= totalLeadCost && totalLeadCost > 0;

  const paymentStatus =
    totalLeadCost === 0
      ? "full"
      : wallet < totalLeadCost
        ? "required"
        : "pending";

  const statusText =
    paymentStatus === "required"
      ? "Waiting for Wallet Recharge"
      : paymentStatus === "pending"
        ? "Deduction Pending"
        : "Fully Settled";


  const handleDeduction = async () => {
    if (!canDeduct) return;

    if (!window.confirm("Deduct selected service cost from vendor wallet?"))
      return;

    try {
      const token = localStorage.getItem("adminToken");

      const res = await fetch("http://localhost:5000/admin/payments/deduct", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          serviceIds: selectedServices,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Deduction failed");
      }

      setWallet((prevWallet) => prevWallet - totalLeadCost);
      setSelectedServices([]);

      await fetchServices();

      console.log("Deduction processed...");
    } catch (err) {
      console.error(err);
      alert("Failed to process deduction");
    }
  };

  if (!vendor) return <p>Vendor not found</p>;

  return (
    <div className="price-details">
      <div className="price-vendor-header">
        <h2>
          <i className="fa-solid fa-money-bill-wave"></i> Pricing Details -{" "}
          {vendor.ownername}
        </h2>
        <p>Overview of services, lead cost and wallet balance.</p>
      </div>

      <div className="price-details-card">
        <div className="card-top">
          <h3>Pricing Summary</h3>
          {paymentFilter === "pending" && (
            <span className={`status-badge ${paymentStatus}`}>
              {statusText}
            </span>
          )}
        </div>

        <div className="payment-tabs">
          <span
            className={paymentFilter === "pending" ? "active" : ""}
            onClick={() => setPaymentFilter("pending")}
          >
            Payment Pending
          </span>

          <span
            className={paymentFilter === "success" ? "active" : ""}
            onClick={() => setPaymentFilter("success")}
          >
            Payment Done
          </span>
        </div>

        {paymentFilter === "pending" && (
          <div className="wallet-summary sticky">
            <div className="wallet-card">
              <span>Wallet Balance</span>
              <h3>₹ {wallet}</h3>
            </div>

            <div className="wallet-card">
              <span>Selected Lead Cost</span>
              <h3>₹ {totalLeadCost}</h3>
            </div>

            <div
              className={`wallet-card action-card ${
                !canDeduct ? "disabled" : ""
              }`}
            >
              <span>Wallet Deduction</span>

              <button
                className="deduct-btn"
                onClick={handleDeduction}
                disabled={!canDeduct}
              >
                {canDeduct ? "Charge Vendor Wallet" : "Insufficient Wallet"}
              </button>
            </div>

           
          </div>
        )}

         {!canDeduct && totalLeadCost > 0 && (
              <p className="wallet-warning">
                <i className="fa-solid fa-triangle-exclamation"></i> Deduction
                unavailable. Please wait for the vendor to recharge the wallet.
              </p>
            )}

        {/* ✅ TABLE */}
        <div className="table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                {paymentFilter === "pending" && <th>Select</th>}
                <th>#</th>
                <th>Service</th>
                <th>Category</th>
                <th>Lead Cost</th>
                <th>Payment</th>
              </tr>
            </thead>
            <tbody>
              {filteredServices.length === 0 ? (
                <tr>
                  <td colSpan={paymentFilter === "pending" ? 6 : 5}>
                    <div className="empty-payment-msg">
                      {paymentFilter === "pending"
                        ? "✅ No pending service payments left for this vendor."
                        : "No completed payments found."}
                    </div>
                  </td>
                </tr>
              ) : (
                filteredServices.map((s, index) => {
                  const leadCost = s.category?.leadCost ?? 0;

                  return (
                    <tr key={s._id}>
                      {paymentFilter === "pending" && (
                        <td>
                          {(s.payment?.status === "pending" ||
                            s.payment?.status === "failed") && (
                            <input
                              type="checkbox"
                              checked={selectedServices.includes(s._id)}
                              onChange={() => toggleServiceSelection(s._id)}
                            />
                          )}
                        </td>
                      )}

                      <td>{index + 1}</td>
                      <td className="service-name">{s.name}</td>
                      <td>{s.category?.name}</td>

                      <td>
                        <span className="cost-badge medium">₹ {leadCost}</span>
                      </td>

                      <td>
                        <span className={`payment-badge ${s.payment?.status}`}>
                          {s.payment?.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PriceDetails;
