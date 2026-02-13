import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Home.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const topVendors = [
  {
    id: 1,
    name: "Digital Rank Web",
    location: "Mavdi",
    rating: 4.2,
    reviews: 127,
    verified: true,
    phone: "9876543210",
    whatsapp: "9876543210",
  },
  {
    id: 2,
    name: "Rajkot Smart AC Services",
    location: "Rajkot",
    rating: 4.2,
    reviews: 127,
    verified: true,
    phone: "9876543211",
    whatsapp: "9876543211",
  },
];


function Home() {
  return (
    <>
      <Navbar />
      <div className="home-page page-enter">
        <section className="hero-section fade-in-up">
          <div className="hero-overlay"></div>

          <div className="container hero-content">
            <h1 className="hero-title">
              Find & Call Local Services
            </h1>

            <p className="hero-subtitle">
              Plumbers, Electricians, Salons & more near you
            </p>

            
            <div className="search-container">
              <form action="/search" method="GET">
                <div className="search-grid">

                  <div className="search-field">
                    <label>Search Service</label>
                    <select name="category_id" required>
                      <option value="">Select a service...</option>
                      <option value="1">AC Repair & Service</option>
                      <option value="5">Computer & Laptop Repair</option>
                      <option value="2">Electrician Services</option>
                      <option value="4">Mobile Repair</option>
                      <option value="3">Plumber Services</option>
                    </select>
                  </div>

                  <div className="search-field">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      defaultValue="Rajkot"
                      placeholder="Enter your city"
                      required
                    />
                  </div>

                  <button type="submit" className="search-btn">
                    <i class="fa-solid fa-magnifying-glass"></i><span>Search</span>
                  </button>

                </div>
              </form>
            </div>
          </div>
        </section>

        <section className="trust-section">
          <div className="container">
            <div className="trust-badges">

              <div className="trust-item fade-in">
                <span className="trust-icon green">✓</span>
                <span className="trust-text">Free for Customers</span>
              </div>

              <div className="trust-item fade-in delay-1">
                <span className="trust-icon blue">✓</span>
                <span className="trust-text">Admin Verified</span>
              </div>

              <div className="trust-item fade-in delay-2">
                <span className="trust-icon orange">✓</span>
                <span className="trust-text">Genuine Local Businesses</span>
              </div>

              <div className="trust-item fade-in delay-3">
                <span className="trust-icon purple">✓</span>
                <span className="trust-text">No Middleman</span>
              </div>

            </div>
          </div>
        </section>

        <section className="popular-services">
          <div className="container">
            <h2 className="section-title fade-in">Popular Services</h2>
            <p className="section-subtitle">
              Explore what people near you are searching for
            </p>

            <div className="services-grid">

             
              <div className="service-card fade-in">
                <div className="service-icon blue">
                  <i className="fas fa-bolt"></i>
                </div>
                <h3>AC Repair & Service</h3>
                <p>
                  We provide professional AC repair, servicing, installation, uninstallation, and gas refilling services for all brands. Our verified technicians offer fast, affordable, and reliable AC solutions for homes, offices, and shops.
                </p>
                <span className="badge available">Available</span>
              </div>

             
              <div className="service-card fade-in delay-1">
                <div className="service-icon orange">
                  <i className="fas fa-laptop"></i>
                </div>
                <h3>Computer & Laptop Repair</h3>
                <p>
                  Professional computer and laptop repair services for hardware issues, software problems, virus removal, and upgrades.
                </p>
                <span className="badge coming">Coming Soon</span>
              </div>

              
              <div className="service-card fade-in delay-2">
                <div className="service-icon purple">
                  <i className="fas fa-bolt"></i>
                </div>
                <h3>Electrician Services</h3>
                <p>
                  Hire certified electricians for electrical wiring, fan and light installation, switchboard repair, inverter setup, and all household electrical work. Safe, fast, and affordable services near you.
                </p>
                <span className="badge coming">Coming Soon</span>
              </div>

             
              <div className="service-card fade-in delay-3">
                <div className="service-icon pink">
                  <i className="fas fa-mobile-alt"></i>
                </div>
                <h3>Mobile Repair</h3>
                <p>
                  Get fast mobile phone repair for screen damage, battery issues, charging problems, and software issues near you.
                </p>
                <span className="badge coming">Coming Soon</span>
              </div>

             
              <div className="service-card fade-in delay-4">
                <div className="service-icon green">
                  <i className="fas fa-wrench"></i>
                </div>
                <h3>Plumber Services</h3>
                <p>
                  Find experienced plumbers for pipe leakage repair, bathroom fittings, toilet repair, kitchen sink issues, and new plumbing installations. Get quick and trustworthy plumbing services at your location.
                </p>
                <span className="badge coming">Coming Soon</span>
              </div>

            </div>
          </div>
        </section>

        <section className="tops-services">
          <div className="container">

      
            <div className="tops-services-header">
              <h2 className="tops-services-title">
                <i className="fas fa-trophy trophy-icon"></i>
                Top Services in Rajkot
              </h2>

              <p className="tops-services-subtitle">
                Connect directly with verified local businesses
              </p>

              <div className="location-badge">
                <span className="location-name">
                  <i className="fas fa-map-marker-alt"></i> Rajkot
                </span>
                <span className="dot"></span>
                <span className="location-meta">2 verified businesses</span>
              </div>
            </div>

         
           

              <div className="vendors-grid">

                {topVendors.map((vendor) => (
                  <div key={vendor.id} className="vendors-card fade-in">

                    <div className="vendors-header">
                      <div>
                        <h3>{vendor.name}</h3>
                        <p className="vendors-location">
                          <i className="fas fa-map-marker-alt"></i> {vendor.location}
                        </p>
                      </div>

                      {vendor.verified && (
                        <span className="verified-badges">
                          <i className="fas fa-shield-alt"></i> Verified
                        </span>
                      )}
                    </div>

                    <div className="vendors-body">
                      <h4>Services Offered:</h4>

                      <div className="vendors-rating">
                        <div className="stars">
                          {[...Array(5)].map((_, i) => (
                            <i
                              key={i}
                              className={`fas fa-star ${i < Math.round(vendor.rating) ? "" : "inactive"}`}
                            ></i>
                          ))}
                        </div>

                        <span className="reviews">
                          {vendor.rating} ({vendor.reviews} reviews)
                        </span>
                      </div>

                      <div className="vendors-actions">
                        <a href className="btn-call">
                          <i className="fas fa-phone"></i> Call Now
                        </a>

                        <a
                          href
                          className="btn-whatsapp"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="fab fa-whatsapp"></i> WhatsApp
                        </a>
                      </div>
                    </div>

                  </div>
                ))}

              </div>


            

           
            <div className="view-all-wrapper">
              <a
                href="/"
                className="view-all-btn"
              >
                <i className="fas fa-search"></i>
                View All Services in Rajkot
                <i className="fas fa-arrow-right"></i>
              </a>
            </div>

          </div>
        </section>

        <section className="how-it-works">
          <div className="container">
            <h2 className="how-title">How It Works</h2>
            <p className="how-subtitle">Simple and direct - no middleman</p>

            <div className="how-it-works-grid">

              
              <div className="card how-card">
                <div className="step-circle blue">1</div>
                <h3>Search Local Service</h3>
                <p>
                  Browse services in your city. Filter by category, area,
                  and reviews to find what you need.
                </p>
              </div>

              
              <div className="card how-card">
                <div className="step-circle orange">2</div>
                <h3>Choose Nearby Business</h3>
                <p>
                  See verified local businesses with real reviews,
                  photos, and contact details.
                </p>
              </div>


              <div className="card how-card">
                <div className="step-circle green">3</div>
                <h3>Call or WhatsApp Directly</h3>
                <p>
                  Connect directly with the business.
                  No booking fees, no commissions, no hassle.
                </p>
              </div>

            </div>
          </div>
        </section>

        <section className="why-choose">
          <div className="container">
            <h2 className="why-title">Why Choose Service Melo</h2>
            <p className="why-subtitle">Built for local communities</p>

            <div className="why-choose-grid">

              <div className="why-card blue">
                <div className="why-icon primary">✓</div>
                <div>
                  <h3>Direct Call Leads</h3>
                  <p>Talk directly to service providers. No waiting for callbacks or quotes.</p>
                </div>
              </div>

              <div className="why-card orange">
                <div className="why-icon orange">
                  <i className="fas fa-money-bill-wave"></i>
                </div>
                <div>
                  <h3>Transparent Commission</h3>
                  <p>
                    We take a small commission to ensure quality service and platform
                    maintenance. Best value for both customers and businesses.
                  </p>
                </div>
              </div>

              <div className="why-card green">
                <div className="why-icon green">✓</div>
                <div>
                  <h3>Local Focus</h3>
                  <p>Only verified local businesses in your city. Support your community.</p>
                </div>
              </div>

              <div className="why-card purple">
                <div className="why-icon purple">✓</div>
                <div>
                  <h3>Fast & Easy</h3>
                  <p>Find what you need in seconds.</p>
                </div>
              </div>

              <div className="why-card red">
                <div className="why-icon red">✓</div>
                <div>
                  <h3>Admin Verified</h3>
                  <p>Every business is manually verified before listing to ensure quality.</p>
                </div>
              </div>

              <div className="why-card cyan">
                <div className="why-icon cyan">✓</div>
                <div>
                  <h3>Real Reviews</h3>
                  <p>Genuine customer reviews help you make informed decisions.</p>
                </div>
              </div>

            </div>
          </div>
        </section>


        <section className="cta-section">
          <div className="cta-overlay"></div>

          <div className="container cta-content">
            <div className="cta-inner">

              <h2 className="cta-title">
                Grow Your Business with Service Melo
              </h2>

              <p className="cta-subtitle">
                Get discovered by thousands of local customers actively searching
                for your services right now
              </p>

             
              <div className="benefits-grid">

                <div className="benefit-card">
                  <div className="benefit-icon yellow">
                    <i className="fas fa-bolt"></i>
                  </div>
                  <h4>Quick Approval</h4>
                  <p>Get approved in hours, not days</p>
                </div>

                <div className="benefit-card">
                  <div className="benefit-icon green">
                    <i className="fas fa-phone"></i>
                  </div>
                  <h4>Instant Leads</h4>
                  <p>Start receiving calls immediately</p>
                </div>

                <div className="benefit-card">
                  <div className="benefit-icon purple">
                    <i className="fas fa-money-bill-wave"></i>
                  </div>
                  <h4>Low Commission</h4>
                  <p>Fair pricing for quality leads</p>
                </div>

              </div>

             
              <a
                href="/vendor/register"
                className="ctas-button"
              >
                <i className="fas fa-rocket"></i>
                Start Growing Today
              </a>

              
              <div className="cta-points">

                <div className="cta-point">
                  <i className="fas fa-clock green"></i>
                  <span>Quick approval process</span>
                </div>

                <div className="cta-point">
                  <i className="fas fa-bolt yellow"></i>
                  <span>Get leads instantly after approval</span>
                </div>

                <div className="cta-point">
                  <i className="fas fa-shield-alt blue"></i>
                  <span>100% secure & verified</span>
                </div>

              </div>

            </div>
          </div>
        </section>

      </div>
      <Footer />
    </>
  );
}

export default Home;
