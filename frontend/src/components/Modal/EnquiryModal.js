// import React from "react";
import ReactDOM from "react-dom";
import "./EnquiryModal.css";

const EnquiryModal = ({ vendorName, vendorId, onClose }) => {
  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="enquiry-card" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="enquiry-close" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>

        <h2 className="enquiry-title">
          <i className="fas fa-envelope"></i> Send Enquiry
        </h2>

        <p className="enquiry-to">
          To: <strong>{vendorName}</strong>
        </p>

        <form>
          <input type="hidden" value={vendorId} />

          <div className="form-group">
            <label>
              Your Message <span className="required">*</span>
            </label>
            <textarea
              rows="4"
              required
              maxLength="1000"
              placeholder="Describe your requirements..."
            ></textarea>
          </div>

          <div className="form-group">
            <label>Your Name (Optional)</label>
            <input type="text" placeholder="Your name" />
          </div>

          <div className="form-group">
            <label>Your Contact (Optional)</label>
            <input type="text" placeholder="Phone or Email" />
          </div>

          <button type="submit" className="btns btn-primary enquiry-submit">
            <i className="fas fa-paper-plane"></i> Send Enquiry
          </button>
        </form>
      </div>
    </div>,
    document.getElementById("modal-root")
  );
};

export default EnquiryModal;
