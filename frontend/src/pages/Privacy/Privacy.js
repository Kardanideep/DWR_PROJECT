import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Privacy.css";

function Privacy() {
    return (
        <>
            <Navbar />
            <div className="privacy-policy page-enter">
                <section className="policy-hero fade-in-up">
                    <div className="container">
                        <h1 className="policy-title">Privacy Policy</h1>

                        <p className="policy-subtitle">
                            Your privacy is important to us at Service Melo.
                        </p>

                        <p className="policy-date">
                            Effective Date: January 28, 2026
                        </p>
                    </div>
                </section>

                <section className="policy-content-section">
                    <div className="container">
                        <div className="policy-wrapper">

                            <div className="policy-card">
                                <div className="policy-text">

                                    <p className="policy-intro">
                                        ServiceMelo respects your privacy and is committed to protecting your
                                        personal information.
                                    </p>

                                    <h3>Information We Collect</h3>
                                    <p>We may collect:</p>
                                    <ul>
                                        <li>Name</li>
                                        <li>Mobile number</li>
                                        <li>Email address</li>
                                        <li>Business details (for vendors)</li>
                                        <li>City, location, service category</li>
                                        <li>Device and usage data for analytics</li>
                                    </ul>

                                    <h3>How We Use Your Information</h3>
                                    <p>We use collected information to:</p>
                                    <ul>
                                        <li>Connect customers with vendors</li>
                                        <li>Provide better services</li>
                                        <li>Improve user experience</li>
                                        <li>Communicate important updates</li>
                                        <li>Prevent fraud and misuse</li>
                                    </ul>

                                    <h3>Data Sharing</h3>
                                    <p>
                                        We do not sell or rent your personal data to advertisers. Information
                                        is shared only:
                                    </p>
                                    <ul>
                                        <li>With matched vendors (for service leads)</li>
                                        <li>When required by law or legal authorities</li>
                                    </ul>

                                    <h3>Data Protection</h3>
                                    <p>
                                        We use reasonable security measures to protect your information.
                                        However, no online platform can guarantee 100% security.
                                    </p>

                                    <h3>Cookies</h3>
                                    <p>
                                        We may use cookies to improve website performance and user experience.
                                    </p>

                                    <h3>User Rights</h3>
                                    <p>Users can request:</p>
                                    <ul>
                                        <li>Update or correction of their data</li>
                                        <li>Account deletion</li>
                                        <li>Stop promotional communication</li>
                                    </ul>

                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <section className="privacy-cta">
                    <div className="container">
                        <h2 className="privacy-cta-title">
                            Your Privacy is Protected
                        </h2>

                        <p className="privacy-cta-subtitle">
                            Start exploring trusted local services with confidence
                        </p>

                        <a
                            href="/"
                            className="privacy-cta-button"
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

export default Privacy;
