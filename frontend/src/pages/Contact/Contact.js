import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Contact.css";

function Contact() {
    return (
        <>
            <Navbar />
            <div className="contact-page page-enter">
                <section className="contact-hero fade-in-up">
                    <div className="container">
                        <h1 className="contact-title-main">Contact Service Melo</h1>

                        <p className="contact-subtitle">
                            We're here to help you find the right local services.
                        </p>
                    </div>
                </section>
                <section className="contact-info-section">
                    <div className="container">
                        <h2 className="contact-info-title">Get In Touch</h2>
                        <p className="contact-info-subtitle">
                            Choose the best way to reach us
                        </p>

                        <div className="contact-info-grid">

                            {/* Email Support */}
                            <div className="contact-info-card">
                                <div className="contact-icon email">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                </div>

                                <h3>Email Us</h3>

                                <p className="contact-primary">
                                    <a href="mailto:servicemelo.help@gmail.com">
                                        servicemelo.help@gmail.com
                                    </a>
                                </p>

                                <p className="contact-note">
                                    We typically respond within <br /> 24-48 hours
                                </p>
                            </div>

                            {/* Office Location */}
                            <div className="contact-info-card">
                                <div className="contact-icon location">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                        <circle cx="12" cy="10" r="3" />
                                    </svg>
                                </div>

                                <h3>Our Location</h3>

                                <p className="contact-primary">
                                    Rajkot, Gujarat, India
                                </p>

                                <p className="contact-note">
                                    Serving multiple cities <br /> across India
                                </p>
                            </div>

                        </div>
                    </div>
                </section>

                <section className="contact-section">
                    <div className="container">
                        <div className="contact-card">

                            <h2 className="contact-title">Send Us a Message</h2>
                            <p className="contact-sub">
                                Fill out the form below and we'll get back to you soon
                            </p>

                            <form
                                action="/contact"
                                method="POST"
                                className="contact-form"
                            >
                                {/* CSRF Token */}
                                <input
                                    type="hidden"
                                    name="_token"
                                    value="y2hMFERBkCfOxPdaDSLr5hffJtrHUQH9etMFgM6B"
                                />

                                {/* Full Name */}
                                <div className="form-group">
                                    <label htmlFor="fullName">Full Name *</label>
                                    <input
                                        type="text"
                                        id="fullName"
                                        name="full_name"
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>

                                {/* Email */}
                                <div className="form-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="Enter your email address"
                                        required
                                    />
                                </div>

                                {/* Mobile */}
                                <div className="form-group">
                                    <label htmlFor="mobile">Mobile Number *</label>
                                    <input
                                        type="tel"
                                        id="mobile"
                                        name="mobile"
                                        placeholder="Enter your 10-digit mobile number"
                                        pattern="[0-9]{10}"
                                        required
                                    />
                                </div>

                                {/* Message */}
                                <div className="form-group">
                                    <label htmlFor="message">Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="5"
                                        placeholder="Tell us how we can help you..."
                                        required
                                    />
                                </div>

                                {/* Submit */}
                                <button type="submit" className="submit-btn">
                                    Send Message
                                </button>
                            </form>

                        </div>
                    </div>
                </section>

                <section className="help-section">
                    <div className="container">
                        <div className="help-content">
                            <h2 className="help-title">We're Here to Help</h2>

                            <div className="help-text">
                                <p>
                                    Whether you have questions about finding local services, need
                                    assistance with our platform, or want to provide feedback, our
                                    team is ready to assist you.
                                </p>

                                <p>
                                    For <strong className="highlight">general enquiries</strong>,{" "}
                                    <strong className="highlight">feedback</strong>, or{" "}
                                    <strong className="highlight">support</strong>, feel free to reach
                                    out through any of the channels above. We value your input and will
                                    respond as soon as possible.
                                </p>

                                <p className="priority-text">
                                    Your satisfaction is our priority. 💙
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="reach-section">
                    <div className="container">
                        <div className="reach-wrapper">

                            <h2 className="reach-title">Our Reach</h2>

                            <div className="reach-card">
                                <div className="reach-icon">🗺️</div>

                                <h3 className="reach-heading">
                                    Serving Communities Across India
                                </h3>

                                <p className="reach-description">
                                    We currently operate online and serve customers across multiple
                                    cities. Our platform connects local service providers with customers
                                    in their area, making it easy to find trusted services wherever you
                                    are.
                                </p>

                                <div className="reach-cities">
                                    <span className="city-tag">Rajkot</span>
                                    <span className="city-tag">Ahmedabad</span>
                                    <span className="city-tag">Surat</span>
                                    <span className="city-tag muted">More cities coming soon...</span>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <section className="cta-section">
                    <div className="container">
                        <h2 className="cta-title">Looking for Local Services?</h2>

                        <p className="cta-text">
                            Start exploring Service Melo today and connect with trusted businesses
                            in your area
                        </p>

                        <a
                            href="/"
                            className="cta-btn"
                        >
                            Go Back to Home
                        </a>
                    </div>
                </section>




            </div>
            <Footer />
        </>
    );
}

export default Contact;
