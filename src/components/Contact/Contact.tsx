import { useEffect } from "react";
import "./Contact.css";

/* ==============================================
   TYPES
============================================== */

type FAQItem = {
  title: string;
  icon: string;
};

function Contact(): JSX.Element {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, []);

  const faqItems: FAQItem[] = [
    { title: "Personal Loan", icon: "💵" },
    { title: "Credit Tracker", icon: "🧾" },
    { title: "FD Select", icon: "🌱" },
    { title: "Money Manager", icon: "💰" },
  ];

  return (
    <section className="help">
      {/* TOP HERO SECTION */}
      <div className="help-hero">
        <h1>We are here to help</h1>

        <div className="help-search">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="What are you looking for?" />
        </div>
      </div>

      {/* FAQ SECTION */}
      <div className="faq-section">
        <div className="faq-container">
          <h2>Frequently asked questions</h2>

          <div className="faq-list">
            {faqItems.map((item: FAQItem, index: number) => (
              <div key={index} className="faq-card">
                <div className="faq-left">
                  <span className="faq-icon">{item.icon}</span>
                  <span className="faq-title">{item.title}</span>
                </div>
                <span className="faq-arrow">→</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CONTACT SECTION */}
      <div className="contact-section">
        <div className="contact-container">
          <p className="contact-subtitle">Not what you need?</p>
          <h2 className="contact-title">Get in touch with us</h2>

          <div className="contact-cards">
            <a href="tel:+919876543210" className="contact-card call-card">
              <div>
                <p>Contact us</p>
                <h3>+91-9876543210</h3>
              </div>
              <div className="contact-icon">📞</div>
            </a>

            <a
              href="mailto:support@badebhaisab.com"
              className="contact-card email-card"
            >
              <div>
                <p>Email us</p>
                <h3>support@bbs.com</h3>
              </div>
              <div className="contact-icon">✉️</div>
            </a>
          </div>

          <div className="service-card">
            <p className="service-small">Always at your service!</p>
            <h3>Monday to Saturday : 9 am to 6 pm</h3>
            <p className="service-muted">(Excluding public holidays)</p>
            <hr />
            <p className="service-response">
              We generally respond within 24–48 working hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;