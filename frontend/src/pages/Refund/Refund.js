import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Refund.css";

function Refund() {
    return (
        <>
            <Navbar />
            <div className="refund-container page-enter">
                <section className="refund-hero fade-in-up">
                    <div className="container">
                        <h1 className="refund-title">Refund &amp; Cancellation Policy</h1>

                        <p className="refund-subtitle">
                            Clear guidelines for our Pay-Per-Lead model.
                        </p>

                        <p className="refund-date">
                            Effective Date: January 28, 2026
                        </p>
                    </div>
                </section>

                <section className="refund-content-section">
                    <div className="container">
                        <div className="refund-wrapper">

                            <div className="refund-card">
                                <div className="refund-text">

                                    <p className="refund-intro">
                                        Because ServiceMelo operates on a Pay-Per-Lead model, refund rules are
                                        clearly defined.
                                    </p>

                                    <h3>When Lead Charges Apply</h3>
                                    <p>Lead amount is deducted when:</p>
                                    <ul>
                                        <li>Vendor receives customer name and contact details</li>
                                        <li>Lead is successfully delivered in vendor dashboard/app</li>
                                    </ul>

                                    <h3>Refund Eligible Cases</h3>
                                    <p>Vendor can raise a request for review if:</p>
                                    <ul>
                                        <li>Customer phone number is invalid</li>
                                        <li>Lead is duplicate</li>
                                        <li>Lead is wrong category</li>
                                        <li>Lead is outside vendor service area</li>
                                        <li>Lead appears fake</li>
                                    </ul>
                                    <p>Refund is approved only after admin verification.</p>

                                    <h3>Non-Refundable Cases</h3>
                                    <p>Refund will not be given if:</p>
                                    <ul>
                                        <li>Customer does not answer calls</li>
                                        <li>Customer changes mind</li>
                                        <li>Vendor responds late</li>
                                        <li>Vendor pricing is high</li>
                                        <li>Customer chooses another vendor</li>
                                    </ul>
                                    <p>These are normal business risks.</p>

                                    <h3>Refund Processing</h3>
                                    <ul>
                                        <li>Approved refunds are credited to vendor wallet</li>
                                        <li>Refund is not transferred to bank account</li>
                                        <li>Processing time: 3–7 working days</li>
                                    </ul>

                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <section className="refund-cta">
                    <div className="container">
                        <h2 className="refund-cta-title">
                            Questions About Refunds?
                        </h2>

                        <p className="refund-cta-subtitle">
                            Contact our support team for assistance
                        </p>

                        <a
                            href="/contact"
                            className="refund-cta-button"
                        >
                            Contact Support
                        </a>
                    </div>
                </section>

            </div>
            <Footer />
        </>
    );
}

export default Refund;
