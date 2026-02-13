import "./Footer.css";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function Footer() {
  return (
    <footer className="app-footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <img src="/logo.png" alt="ServiceMelo" className="footer-logo" />
          <p>
            Find & call trusted local services near you. Simple, fast, and completely free.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footers-links">
          <h5><i className="bi bi-link-45deg"></i> Quick Links</h5>
          <Link to="/"><i className="bi bi-house-door"></i> Home</Link>
          <Link to="/about"><i className="bi bi-exclamation-circle"></i> About Us</Link>
          <Link to="/contact"><i className="bi bi-envelope"></i> Contact Us</Link>
          <Link to="/faq"><i className="bi bi-question-circle"></i> FAQ</Link>
        </div>

        {/* Legal */}
        <div className="footers-links">
          <h5><i className="bi bi-file-earmark-medical"></i> Legal</h5>
          <Link to="/terms"><i className="bi bi-shield"></i> Terms & Conditions</Link>
          <Link to="/privacy"><i className="bi bi-lock"></i> Privacy Policy</Link>
          <Link to="/refund"><i className="bi bi-arrow-repeat"></i> Refund & Cancellation Policy</Link>
        </div>

        {/* Support */}
        <div className="footers-socials">
          <h5><i className="bi bi-headphones"></i> Support</h5>

          <span><i className="bi bi-envelope"></i> Mail</span>
          <a href="mailto:servicemelo.help@gmail.com" className="footer-email">
            <h6>servicemelo.help@gmail.com</h6>
          </a>

          <span><i className="bi bi-geo-alt"></i> Location</span>
          <h6 className="add">Gujarat</h6>
        </div>

      </div>

      <hr className="line" />

      <div className="footer-bottom">
        ❤️ © {new Date().getFullYear()} Service Melo. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
