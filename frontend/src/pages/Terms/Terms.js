import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Terms.css";

function Terms() {
    return (
        <>
            <Navbar />
            <div className="terms-page page-enter">
                <section className="terms-hero fade-in-up">
                    <div className="container">
                        <h1 className="terms-title">Terms &amp; Conditions</h1>

                        <p className="terms-subtitle">
                            Please read these terms carefully before using Service Melo.
                        </p>

                        <p className="terms-date">
                            Effective Date: January 28, 2026
                        </p>
                    </div>
                </section>
                <section className="terms-content-section">
                    <div className="container">
                        <div className="terms-wrapper">

                            <div className="terms-card">
                                <div className="terms-text">

                                    <p className="terms-meta">
                                        <strong>Website:</strong>{" "}
                                        <a href="/">servicemelo</a><br />
                                        <strong>Effective Date:</strong> January 28, 2026
                                    </p>

                                    <p>
                                        Welcome to ServiceMelo. By accessing or using this website and
                                        services, you agree to comply with and be bound by these Terms &
                                        Conditions.
                                    </p>

                                    <h3>1. About ServiceMelo</h3>
                                    <p>
                                        ServiceMelo is an online digital platform that connects customers
                                        with independent local service providers ("Vendors"). ServiceMelo
                                        itself does not provide any services directly. We only act as a
                                        technology marketplace.
                                    </p>

                                    <h3>2. Platform Usage</h3>
                                    <p>Users must:</p>
                                    <ul>
                                        <li>Provide correct and genuine information</li>
                                        <li>Use the platform honestly</li>
                                        <li>Not misuse the platform for fraud, spam, or fake activity</li>
                                    </ul>
                                    <p>Any misuse can result in account suspension or permanent ban.</p>

                                    <h3>3. Vendor Responsibilities</h3>
                                    <p>Vendors agree that:</p>
                                    <ul>
                                        <li>All business information provided is true and accurate</li>
                                        <li>They will offer genuine services only</li>
                                        <li>They will behave professionally with customers</li>
                                        <li>
                                            They are fully responsible for pricing, quality, and delivery of
                                            services
                                        </li>
                                    </ul>
                                    <p>
                                        Fake listings or misleading information are strictly prohibited.
                                        ServiceMelo is not responsible for vendor behavior or service
                                        quality.
                                    </p>

                                    <h3>4. Pay-Per-Lead Model</h3>
                                    <p>ServiceMelo works on a Pay-Per-Lead basis:</p>
                                    <ul>
                                        <li>Vendors pay only when they receive a customer inquiry (lead)</li>
                                        <li>Lead price is clearly shown before deduction</li>
                                        <li>Receiving a lead does not guarantee conversion into business</li>
                                        <li>
                                            Business success depends on vendor's communication, pricing, and
                                            service quality
                                        </li>
                                    </ul>

                                    <h3>5. Free Credits & Promotions</h3>
                                    <ul>
                                        <li>Free credits are promotional offers</li>
                                        <li>They expire after the validity period</li>
                                        <li>
                                            They are non-transferable and cannot be withdrawn as cash
                                        </li>
                                    </ul>

                                    <h3>6. Account Suspension or Termination</h3>
                                    <p>ServiceMelo reserves the right to suspend or permanently block accounts if:</p>
                                    <ul>
                                        <li>Fake or misleading information is used</li>
                                        <li>Fraudulent activity is detected</li>
                                        <li>Multiple complaints are received</li>
                                        <li>Platform misuse occurs</li>
                                    </ul>
                                    <p>No refund will be provided in such cases.</p>

                                    <h3>7. Intellectual Property</h3>
                                    <p>
                                        All website content, logo, name "ServiceMelo", design, and branding
                                        belong to ServiceMelo. Unauthorized copying or use is prohibited.
                                    </p>

                                    <h3>8. Limitation of Liability</h3>
                                    <p>ServiceMelo is not responsible for:</p>
                                    <ul>
                                        <li>Quality of services</li>
                                        <li>Pricing disputes</li>
                                        <li>Customer-vendor disagreements</li>
                                        <li>Any financial loss between users</li>
                                    </ul>
                                    <p>We only provide a technology platform.</p>

                                    <h3>9. Changes to Terms</h3>
                                    <p>
                                        ServiceMelo may update these terms at any time. Continued use of the
                                        platform means you accept the updated terms.
                                    </p>

                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <section className="cta-home">
                    <div className="container">
                        <h2 className="cta-home-title">
                            Ready to Explore Local Services?
                        </h2>

                        <p className="cta-home-subtitle">
                            Start discovering trusted businesses in your area
                        </p>

                        <a
                            href="/"
                            className="cta-home-button"
                        >
                            Go to Home
                        </a>
                    </div>
                </section>


            </div>
            <Footer />
        </>
    );
}

export default Terms;
