import { useState } from "react";
import "./Faq.css";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

const faqs = [
  {
    section: "General Questions",
    icon: "❓",
    items: [
      {
        q: "What is Service Melo?",
        a: "Service Melo is a local service discovery platform that helps users find and contact trusted local service providers quickly and easily."
      },
      {
        q: "Is Service Melo free to use?",
        a: "Yes! Service Melo is completely free for customers to search and contact service providers."
      },
      {
        q: "Do I need to create an account?",
        a: "No, you can browse and explore services without creating an account."
      }
    ]
  },
  {
    section: "Service & Usage",
    icon: "🔍",
    items: [
      {
        q: "How do I find a service near me?",
        a: "Select your city and browse categories or search directly."
      },
      {
        q: "Does Service Melo provide services?",
        a: "No. We only connect customers with independent service providers."
      },
      {
        q: "Are businesses verified?",
        a: "We review listings to ensure quality, but users should verify independently."
      }
    ]
  }
];

function Faq() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
        <Navbar />
    <main className="faq-page">

      {/* Hero */}
      <section className="faq-hero fade-in-up">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p>Everything you need to know about Service Melo.</p>
        </div>
      </section>

      {/* Intro */}
      <section className="faq-intro">
        <div className="container">
          <p>
            Have questions about Service Melo? If you need help, feel free to{" "}
            <Link to="/contact">contact us</Link>.
          </p>
        </div>
      </section>

      {/* FAQ List */}
      <section className="faq-section">
        <div className="container">
          {faqs.map((group, gIndex) => (
            <div key={gIndex} className="faq-group">
              <h2>
                <span className="faq-group-icon">{group.icon}</span>
                {group.section}
              </h2>

              {group.items.map((item, i) => {
                const index = `${gIndex}-${i}`;
                return (
                  <div
                    key={index}
                    className={`faq-item ${activeIndex === index ? "active" : ""}`}
                  >
                    <div
                      className="faq-question"
                      onClick={() => toggleFaq(index)}
                    >
                      <h3>{item.q}</h3>
                      <span className="faq-icon">
                        {activeIndex === index ? "−" : "+"}
                      </span>
                    </div>

                    <div className="faq-answer">
                      <p>{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="faq-cta">
        <div className="container">
          <h2>Didn't Find What You Were Looking For?</h2>
          <p>Our support team is ready to help you.</p>
          <Link to="/contact" className="cta-btn">Contact Us</Link>
        </div>
      </section>

    </main>
    <Footer />
    </>
  );
}

export default Faq;
