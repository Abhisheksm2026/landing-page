import { useEffect } from "react";
import "./AboutUs.css";

export default function AboutUs(): JSX.Element {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto", // use "smooth" if you want animation
    });
  }, []);

  return (
    <section className="about">
      <div className="about-container">
        
        {/* HERO SECTION */}
        <div className="about-hero">
          <h1>
            Empowering India With{" "}
            <span>Financial Confidence</span>
          </h1>

          <p>
            We simplify credit awareness and financial access so every
            individual can make informed financial decisions without confusion
            or hidden traps.
          </p>
        </div>

        {/* MISSION / VISION */}
        <div className="about-grid">
          <div className="about-card">
            <h3>Our Mission</h3>
            <p>
              To make credit score access transparent, fast, and secure for
              everyone. We believe financial literacy should not be complicated.
            </p>
          </div>

          <div className="about-card">
            <h3>Our Vision</h3>
            <p>
              To become India’s most trusted digital platform for credit
              insights and financial empowerment.
            </p>
          </div>

          <div className="about-card">
            <h3>Why We Exist</h3>
            <p>
              Millions struggle with credit confusion. We exist to remove
              complexity and provide clarity with trust-first design.
            </p>
          </div>
        </div>

        {/* VALUES SECTION */}
        <div className="about-values">
          <h2>Our Core Values</h2>

          <div className="values-list">
            <div className="value-item">
              <h4>Transparency</h4>
              <p>No hidden conditions. Clear communication always.</p>
            </div>

            <div className="value-item">
              <h4>Security</h4>
              <p>Data protection and user privacy are our top priorities.</p>
            </div>

            <div className="value-item">
              <h4>User First</h4>
              <p>Every feature is designed around user trust and simplicity.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}