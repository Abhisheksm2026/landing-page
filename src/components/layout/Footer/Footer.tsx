import { useEffect, useState } from "react";
import "./Footer.css";

import appStoreImg from "../../../assets/app-store.png";
import playStoreImg from "../../../assets/play-store.png";

const Footer: React.FC = () => {
  const [showArrow, setShowArrow] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowArrow(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const searchTags = [
    "Personal Loan",
    "Marriage Loan",
    "Vehicle Loan",
    "Travel Loan",
    "Shopping Loan",
    "Medical Loan",
    "Home Renovation Loan",
    "Education Loan",
  ];

  return (
    <>
      <div className="footer-divider">
        <div className="divider-glow"></div>
      </div>

      <footer className="footer">
        {/* Background Orbs */}
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>

        <div className="footer-container">
          {/* Heading Section */}
          <div className="footer-heading">
            <span className="footer-tag">
              Trusted Financial Ecosystem
            </span>

            <h2 className="footer-title">
              Build Your{" "}
              <span className="gradient-text">
                Financial Future
              </span>
              <br />
              With{" "}
              <span className="gradient-text-secondary">
                BadeBhaiSab
              </span>
            </h2>

            <p className="footer-subtitle">
              Smart financial tools, intelligent monitoring, and
              AI-powered guidance designed for modern India.
            </p>
          </div>

          {/* Search Tags */}
          <div className="footer-search">
            <h3>
              Popular{" "}
              <span className="gradient-inline">
                Financial Searches
              </span>
            </h3>

            <div className="search-tags">
              {searchTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="tag"
                  style={{
                    animationDelay: `${idx * 0.05}s`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Main Grid */}
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <h2 className="logo">
                BADE
                <span>BHAISAB</span>
              </h2>

              <p className="tagline">
                Empowering your financial future through
                intelligent systems and smarter experiences.
              </p>

              <div className="social-icons">
                <a href="#" aria-label="YouTube">
                  ▶
                </a>
                <a href="#" aria-label="Facebook">
                  f
                </a>
                <a href="#" aria-label="Twitter">
                  𝕏
                </a>
                <a href="#" aria-label="Website">
                  ◎
                </a>
                <a href="#" aria-label="LinkedIn">
                  in
                </a>
              </div>

              <div className="support-card">
                <p>Need assistance with your finances?</p>

                <button className="ticket-btn">
                  Raise a Ticket
                </button>
              </div>
            </div>

            {/* Links */}
            <div className="footer-links">
              <div className="links-group">
                <h4>Company</h4>

                <ul>
                  <li>About Us</li>
                  <li>Privacy Policy</li>
                  <li>Lending Partners</li>
                  <li>Terms & Conditions</li>
                  <li>DLG Disclosure</li>
                  <li>Grievance Redressal</li>
                </ul>
              </div>

              <div className="links-group">
                <h4>Products</h4>

                <ul>
                  <li>Personal Loan</li>
                  <li>Marriage Loan</li>
                  <li>Vehicle Loan</li>
                  <li>Travel Loan</li>
                  <li>Shopping Loan</li>
                  <li>Education Loan</li>
                </ul>
              </div>

              <div className="links-group">
                <h4>Calculators</h4>

                <ul>
                  <li>EMI Calculator</li>
                  <li>Bike Loan EMI</li>
                  <li>Education Loan EMI</li>
                  <li>Vehicle Loan EMI</li>
                  <li>Personal Loan EMI</li>
                </ul>
              </div>

              <div className="links-group">
                <h4>Contact</h4>

                <ul>
                  <li>support@badebhaisab.com</li>
                  <li>+91 1800 123 4567</li>
                  <li>Mon – Sat, 9AM – 7PM</li>
                </ul>

                <div className="app-badges">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={appStoreImg}
                      alt="Download on the App Store"
                    />
                  </a>

                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={playStoreImg}
                      alt="Get it on Google Play"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <div className="newsletter-glow"></div>

            <h4>
              Get{" "}
              <span className="gradient-inline">
                Financial Insights
              </span>{" "}
              Delivered Weekly
            </h4>

            <p>
              Stay updated with AI-driven money tips,
              investment ideas, and financial guidance.
            </p>

            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Your email address"
              />

              <button>Subscribe</button>
            </div>
          </div>

          {/* Bottom */}
          <div className="footer-bottom">
            <p>
              © 2026 BADEBHAISAB. All rights reserved.
            </p>

            <div className="legal-links">
              <span>Cookies</span>
              <span>Legal</span>
              <span>Security</span>
            </div>
          </div>
        </div>
      </footer>

      {showArrow && (
        <button
          className="scroll-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </>
  );
};

export default Footer;