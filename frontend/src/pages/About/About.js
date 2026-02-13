import "./About.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function About() {
    return (
        <>
            <Navbar />

            <div className="about-page page-enter">
                {/* Hero Section */}
                <section className="about-hero">
                    <h1>About Service Melo</h1>
                    <p>
                        Connecting customers with trusted local services, fast and simple.
                    </p>
                </section>

                {/* Who We Are Section */}
                <section className="divider">
                    <div className="who-we-are-box">
                        <h3>Who We Are</h3>

                        <p>
                            <strong>Service Melo</strong> is a local service discovery platform designed
                            to help customers find nearby service providers quickly and easily. Whether
                            you need a plumber, electrician, salon, doctor, or any other local service,
                            we make it simple to connect directly with trusted businesses in your area.
                        </p>

                        <p>
                            We focus on <strong className="one">simplicity, trust, and speed</strong>. No complicated
                            booking systems, no hidden fees, and no endless scrolling through ads. Just
                            real local businesses you can call or message right away.
                        </p>

                        <p>
                            Our mission is to bring customers and local service providers closer
                            together, creating a transparent marketplace where quality matters more
                            than advertising budgets.
                        </p>
                    </div>
                </section>


                {/* Problem */}
                <section className="about-content">
                    <div className="spacer">
                        <h1>The Problem We're Solving</h1>
                        <p>
                            Finding reliable local services shouldn't be this hard
                        </p>
                    </div>
                    <div className="about-card-main">
                        <div className="about-card">
                            <div className="emoji one">😓</div>
                            <h3>Wasted Time</h3>
                            <p>
                                Customers spend hours searching through fake listings, outdated information, and irrelevant ads.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="emoji warning">❌</div>
                            <h3>Lack of Trust</h3>
                            <p>
                                Fake reviews, unverified businesses, and unreliable contact numbers make it hard to know who to trust.
                            </p>
                        </div>

                        <div className="about-card">
                            <div className="emoji purple">💸</div>
                            <h3>No Direct Contact</h3>
                            <p>
                                Many platforms add unnecessary steps between customers and businesses, causing delays and confusion.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Solution Section */}
                <section className="about-solution">
                    <div className="section-header">
                        <h1>How Service Melo Solves This</h1>
                        <p>A simpler, more transparent way to find local services</p>
                    </div>

                    <div className="solution-cards">
                        <div className="solution-card one">
                            <div className="card-header">
                                <div className="check-icon one">✓</div>
                                <h3>Local-First Approach</h3>
                            </div>
                            <p>
                                We only list verified businesses in your city, ensuring you find services that are actually nearby and available.
                            </p>
                        </div>

                        <div className="solution-card two">
                            <div className="card-header">
                                <div className="check-icon two">✓</div>
                                <h3>Direct Communication</h3>
                            </div>
                            <p>
                                Call or WhatsApp businesses directly. No intermediaries, no booking fees, no waiting for quotes.
                            </p>
                        </div>

                        <div className="solution-card three">
                            <div className="card-header">
                                <div className="check-icon three">✓</div>
                                <h3>Admin Verified</h3>
                            </div>
                            <p>
                                Every business is manually verified by our team before appearing on the platform. No spam, no fake listings.
                            </p>
                        </div>

                        <div className="solution-card four">
                            <div className="card-header">
                                <div className="check-icon four">✓</div>
                                <h3>Simple Experience</h3>
                            </div>
                            <p>
                                Clean interface, no complicated filters, no account required. Find what you need in seconds.
                            </p>
                        </div>
                    </div>

                </section>

                {/* Different Section */}
                <section className="about-different">
                    <div className="section-header">
                        <h1>Why Service Melo is Different</h1>
                        <p>Built for real people, not advertisers</p>
                    </div>

                    <div className="different-cards">
                        <div className="solution-cards">

                            <div className="different-card">
                                <div className="different-card-inner">
                                    <div className="check-icon diff one">✓</div>
                                    <div className="different-card-content">
                                        <h3>100% Free for Customers</h3>
                                        <p>
                                            No hidden charges, no subscription fees. Finding local services is completely free.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="different-card">
                                <div className="different-card-inner">
                                    <div className="check-icon diff two">✓</div>
                                    <div className="different-card-content">
                                        <h3>Genuine Local Businesses</h3>
                                        <p>
                                            We prioritize real local businesses over big chains and aggressive advertisers.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="different-card">
                                <div className="different-card-inner">
                                    <div className="check-icon diff three">✓</div>
                                    <div className="different-card-content">
                                        <h3>No Ads Clutter</h3>
                                        <p>
                                            Clean, distraction-free experience. Search results are based on relevance, not who paid the most.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="different-card">
                                <div className="different-card-inner">
                                    <div className="check-icon diff four">✓</div>
                                    <div className="different-card-content">
                                        <h3>Lightning Fast</h3>
                                        <p>
                                            No long registration forms, no complex dashboards. Just search and connect.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="different-card">
                                <div className="different-card-inner">
                                    <div className="check-icon diff five">✓</div>
                                    <div className="different-card-content">
                                        <h3>Transparent Model</h3>
                                        <p>
                                            What you see is what you get. No hidden algorithms or pay-to-rank schemes.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="different-card">
                                <div className="different-card-inner">
                                    <div className="check-icon diff six">✓</div>
                                    <div className="different-card-content">
                                        <h3>Community Focused</h3>
                                        <p>
                                            We help strengthen local communities by supporting small businesses.
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>

                </section>

                {/* Our Values */}
                <section className="values-section">
                    <div className="values-header">
                        <h1>Our Values</h1>
                        <p>What drives us every day</p>
                    </div>

                    <div className="values-grid">
                        <div className="value-card">
                            <div className="handshake-icon">🤝</div>

                            <h3>Trust</h3>
                            <p>
                                We verify every business to ensure customers can trust the services they find.
                            </p>
                        </div>

                        <div className="value-card">
                            <div className="search-icon">🔍</div>
                            <h3>Transparency</h3>
                            <p>
                                No hidden fees, no fake reviews. What you see is exactly what you get.
                            </p>
                        </div>

                        <div className="value-card">
                            <div className="lightning-icon">⚡</div>
                            <h3>Simplicity</h3>
                            <p>
                                We believe finding local services should be quick, easy, and hassle-free.
                            </p>
                        </div>

                        <div className="value-card">
                            <div className="growth-icon">🌱</div>
                            <h3>Local Growth</h3>
                            <p>
                                We support local businesses and help them connect with their community.
                            </p>
                        </div>
                    </div>
                </section>


                {/* Vision Section */}
                <section className="vision-section">
                    <div className="container">
                        <div className="vision-wrapper">
                            <span className="vision-badge">Our Vision</span>

                            <h2 className="vision-title">
                                Building the Future of Local Services
                            </h2>

                            <p className="vision-description">
                                We're just getting started. Our goal is to expand Service Melo to more
                                cities across India, making it easier for millions of people to find
                                trusted local services. We're committed to supporting small businesses
                                with better technology while keeping the experience simple and
                                accessible for everyone.
                            </p>

                            <div className="vision-features">
                                <div className="vision-feature">
                                    <div className="vision-icon">🌍</div>
                                    <h4>More Cities</h4>
                                    <p>Expanding reach across India</p>
                                </div>

                                <div className="vision-feature">
                                    <div className="vision-icon">🏪</div>
                                    <h4>Business Support</h4>
                                    <p>Tools to help local businesses grow</p>
                                </div>

                                <div className="vision-feature">
                                    <div className="vision-icon">🚀</div>
                                    <h4>Better Discovery</h4>
                                    <p>Smarter search, faster results</p>
                                </div>

                                <div className="vision-feature">
                                    <div className="vision-icon">💡</div>
                                    <h4>Simple Tech</h4>
                                    <p>Innovation without complexity</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Home page link */}
                <section className="cta-section">
                    <div className="container">
                        <h2 className="cta-title">
                            Find Trusted Local Services Near You
                        </h2>

                        <p className="cta-subtitle">
                            Start exploring verified businesses in your area
                        </p>

                        <a
                            href="/"
                            className="cta-button"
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

export default About;
