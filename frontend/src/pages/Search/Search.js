// import { useSearchParams } from "react-router-dom";
// import "./Search.css";
// import Navbar from "../../components/Navbar/Navbar";
// import Footer from "../../components/Footer/Footer";
// import { useState } from "react";
// import EnquiryModal from "../../components/Modal/EnquiryModal";

// const vendors = [
//     {
//         id: 1,
//         name: "Rajkot Smart AC Services",
//         city: "Rajkot",
//         area: "Rajkot",
//         category: "AC Repair & Service",
//         category_id: 1,
//         rating: 5.0,
//         reviews: 2,
//         description: "We are operating all over city",
//         images: [
//             "/main1.jpeg",
//             "/main1.jpg",
//         ],
//         verified: true,
//         price: 120,
//     },
// ];

// const CATEGORY_MAP = {
//     1: { name: "AC Repair & Service", icon: "fas fa-bolt", price: 120 },
//     2: { name: "Computer & Laptop Repair", icon: "fas fa-laptop", price: 100 },
//     3: { name: "Electrician Services", icon: "fas fa-bolt", price: 80 },
//     4: { name: "Mobile Repair", icon: "fas fa-mobile-alt", price: 80 },
//     5: { name: "Plumber Services", icon: "fas fa-wrench", price: 80 },
// };

// export default function Search() {
//     const [params] = useSearchParams();
//     const [showModal, setShowModal] = useState(false);
//     const [selectedVendor, setSelectedVendor] = useState(null);

//     const city = params.get("city");
//     const categoryId = Number(params.get("category_id"));

//     const filteredVendors = vendors.filter(
//         (v) =>
//             (!city || v.city.toLowerCase() === city.toLowerCase()) &&
//             (!categoryId || v.category_id === categoryId)
//     );

//     return (
//         <>
//             <Navbar />
//             <div className="search-page">
//                 <section className="search-results">
//                     <div className="container">

//                         {/* Header */}
//                         <div className="search-header">
//                             <a href="/" className="back-link">
//                                 <i className="fas fa-arrow-left"></i> Back to Home
//                             </a>

//                             <h1 className="search-title">
//                                 <i className={CATEGORY_MAP[categoryId]?.icon}></i>{" "}
//                                 {CATEGORY_MAP[categoryId]?.name || "All Services"}{" "}
//                                 in {city || "All Cities"}
//                             </h1>

//                             <p className="search-meta">
//                                 Found <strong>{filteredVendors.length}</strong> verified service provider
//                             </p>
//                         </div>

//                         {/* Vendor Grid */}
//                         <div className="search-vendor-grid">

//                             {filteredVendors.map((vendor) => (
//                                 <div key={vendor.id} className="vendor-card">

//                                     {/* Images */}
//                                     <div className="vendor-images">
//                                         {vendor.images.map((img, i) => (
//                                             <img key={i} src={img} alt="Service" />
//                                         ))}
//                                     </div>

//                                     {/* Info */}
//                                     <div className="vendor-info">
//                                         <h3>{vendor.name}</h3>

//                                         <div className="vendor-meta">
//                                             <span>
//                                                 <i className="fas fa-map-marker-alt"></i>{" "}
//                                                 {vendor.city}, {vendor.area}
//                                             </span>
//                                             <span>
//                                                 <i className="fas fa-bolt"></i> {vendor.category}
//                                             </span>
//                                         </div>
//                                     </div>

//                                     {/* Rating */}
//                                     <div className="vendor-rating">
//                                         <div className="stars">
//                                             {[...Array(5)].map((_, i) => (
//                                                 <i
//                                                     key={i}
//                                                     className="fas fa-star"
//                                                     style={{
//                                                         color:
//                                                             i < Math.round(vendor.rating)
//                                                                 ? "#fbbf24"
//                                                                 : "#e5e7eb",
//                                                     }}
//                                                 ></i>
//                                             ))}
//                                         </div>
//                                         <span>
//                                             {vendor.rating} ({vendor.reviews} reviews)
//                                         </span>

//                                     </div>
//                                     <a
//                                         href="/user/login"
//                                         className="btn btn-outline-primary login-rate-btn"
//                                     >
//                                         <i className="fas fa-star"></i> Login to Rate
//                                     </a>

//                                     <p className="vendor-desc">{vendor.description}</p>

//                                     {/* Actions */}
//                                     <div className="vendor-actions">
//                                         <button className="btn-call">
//                                             <i className="fas fa-phone"></i> Call Now
//                                         </button>
//                                         <button className="btn-whatsapp">
//                                             <i className="fab fa-whatsapp"></i> WhatsApp
//                                         </button>
//                                     </div>

//                                     <button className="btn-enquiry" onClick={() => {
//                                         setSelectedVendor(vendor);
//                                         setShowModal(true);
//                                     }} >
//                                         <i className="fas fa-envelope"></i> Send Enquiry
//                                     </button>

//                                     {/* Verified */}
//                                     {vendor.verified && (
//                                         <span className="verified-badge">
//                                             <i className="fas fa-check-circle"></i> Verified
//                                         </span>
//                                     )}
//                                 </div>
//                             ))}

//                         </div>
//                         {filteredVendors.length === 0 && (
//                             <div className="empty-state card">
//                                 <div className="empty-icon">
//                                     <i className="fas fa-search"></i>
//                                 </div>

//                                 <h2 className="empty-title">
//                                     No Service Providers Found
//                                 </h2>

//                                 <p className="empty-text">
//                                     We couldn't find any Mobile Repair services in Rajkot at the moment.
//                                 </p>

//                                 <a href="/" className="btn btn-primary empty-btn">
//                                     <i className="fas fa-home go-to-home"></i> Go Back Home
//                                 </a>
//                             </div>
//                         )}
//                         {/* Vendor Info */}
//                         <div className="lead-info">
//                             <p>
//                                 <i className="fas fa-info-circle"></i>
//                                 <strong> For Vendors:</strong> Each lead costs ₹{CATEGORY_MAP[categoryId]?.price || '120'}.
//                                 <a href="/vendor/register"> Register your business</a>
//                             </p>
//                         </div>

//                     </div>

//                 </section>
//             </div>
//             {showModal && selectedVendor && (
//                 <EnquiryModal
//                     vendorName={selectedVendor.name}
//                     vendorId={selectedVendor.id}
//                     onClose={() => setShowModal(false)}
//                 />
//             )}

//             <Footer />
//         </>
//     );
// }

import { useSearchParams } from "react-router-dom";
import "./Search.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { useEffect, useState } from "react";
import EnquiryModal from "../../components/Modal/EnquiryModal";
import axios from "axios";

const CATEGORY_MAP = {
  1: { name: "AC Repair & Service", icon: "fas fa-bolt", price: 120 },
  5: { name: "Computer & Laptop Repair", icon: "fas fa-laptop", price: 100 },
  2: { name: "Electrician Services", icon: "fas fa-bolt", price: 80 },
  4: { name: "Mobile Repair", icon: "fas fa-mobile-alt", price: 80 },
  3: { name: "Plumber Services", icon: "fas fa-wrench", price: 80 },
};

export default function Search() {
  const [params] = useSearchParams();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);

  const city = params.get("city");
  const categoryId = params.get("category_id");

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);

        const res = await axios.get("http://localhost:5000/search", {
          params: {
            city,
            category_id: categoryId,
          },
        });

        // console.log(res.data.data)

        setServices(res.data.data || []);
        console.log("deeep", res.data.data);
      } catch (error) {
        console.error("Failed to fetch services", error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [city, categoryId]);

  return (
    <>
      <Navbar />
      <div className="search-page">
        <section className="search-results">
          <div className="container">
      
            <div className="search-header">
              <a href="/" className="back-link">
                <i className="fas fa-arrow-left"></i> Back to Home
              </a>

              <h1 className="search-title">
                <i className={CATEGORY_MAP[categoryId]?.icon}></i>{" "}
                {CATEGORY_MAP[categoryId]?.name || "All Services"} in{" "}
                {city || "All Cities"}
              </h1>

              <p className="search-meta">
                Found <strong>{services.length}</strong> verified service
                provider
              </p>
            </div>

       
            {loading && <p>Loading services...</p>}

            
            <div className="search-vendor-grid">
              {services.map((service, index) => (
                <div key={index} className="vendor-card">
                 
                  <div className="vendor-images">
                    {Array.isArray(service.images) &&
                      service.images.map((img, i) => {
                        console.log("img", img);
                        return <img key={i} src={img} alt="Service" />;
                      })}
                  </div>

              
                  <div className="vendor-info">
                    <h3>{service.serviceName}</h3>

                    <div className="vendor-meta">
                      <span>
                        <i className="fas fa-map-marker-alt"></i>{" "}
                        {service.vendor.city}
                      </span>
                      <span>
                        <i className="fas fa-bolt"></i> {service.category.name}
                      </span>
                    </div>
                  </div>

                 
                  <div className="vendor-rating">
                    <div className="stars">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className="fas fa-star"
                          style={{ color: "#fbbf24" }}
                        ></i>
                      ))}
                    </div>
                    <span>5.0</span>
                  </div>

                  <p className="vendor-desc">
                    {service.review || "No review available"}
                  </p>

                
                  <div className="vendor-actions">
                    <a
                      href={`tel:${service.vendor.phone}`}
                      className="btn-call"
                    >
                      <i className="fas fa-phone"></i> Call Now
                    </a>

                    <a
                      href={`https://wa.me/91${service.vendor.phone}`}
                      className="btn-whatsapp"
                    >
                      <i className="fab fa-whatsapp"></i> WhatsApp
                    </a>
                  </div>

                  <button
                    className="btn-enquiry"
                    onClick={() => {
                      setSelectedVendor(service);
                      setShowModal(true);
                    }}
                  >
                    <i className="fas fa-envelope"></i> Send Enquiry
                  </button>

                  <span className="verified-badge">
                    <i className="fas fa-check-circle"></i> Verified
                  </span>
                </div>
              ))}
            </div>

          
            {!loading && services.length === 0 && (
              <div className="empty-state card">
                <div className="empty-icon">
                  <i className="fas fa-search"></i>
                </div>

                <h2 className="empty-title">No Service Providers Found</h2>

                <p className="empty-text">
                  We couldn't find any Mobile Repair services in Rajkot at the
                  moment.
                </p>

                <a href="/" className="btn btn-primary empty-btn">
                  <i className="fas fa-home go-to-home"></i> Go Back Home
                </a>
              </div>
            )}

            
            <div className="lead-info">
              <p>
                <i className="fas fa-info-circle"></i>
                <strong> For Vendors:</strong> Each lead costs ₹
                {CATEGORY_MAP[categoryId]?.price || "120"}.
                <a href="/vendor/register"> Register your business</a> to start
                receiving customers.
              </p>
            </div>
          </div>
        </section>
      </div>

      {showModal && selectedVendor && (
        <EnquiryModal
          vendorName={selectedVendor.serviceName}
          onClose={() => setShowModal(false)}
        />
      )}

      <Footer />
    </>
  );
}
