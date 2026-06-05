import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

import avatar1 from "../../assets/images/avatar1.jpg";
import avatar2 from "../../assets/images/avatar2.jpg";
import avatar3 from "../../assets/images/avatar3.jpg";
import avatar4 from "../../assets/images/avatar4.jpg";
import avatar5 from "../../assets/images/avatar5.jpg";
import avatar6 from "../../assets/images/avatar6.jpg";
import avatar7 from "../../assets/images/avatar7.jpg";
import avatar8 from "../../assets/images/avatar8.jpg";

import "./Testimonials.css";

type Testimonial = {
  name: string;
  occupation: string;
  date: string;
  text: string;
  image: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Anil",
    occupation: "Grocery Shop Owner",
    date: "12 Feb 2026",
    text: "Overall a fantastic app, your money, savings and loans all in one place.",
    image: avatar1,
  },
  {
    name: "Ritika",
    occupation: "Working Student",
    date: "28 Jan 2026",
    text: "The monthly reports helped me track and improve my financial planning.",
    image: avatar2,
  },
  {
    name: "Vikram",
    occupation: "Delivery Partner",
    date: "16 Feb 2026",
    text: "Smart monitoring and insights make this platform extremely reliable.",
    image: avatar3,
  },
  {
    name: "Raj",
    occupation: "Household Worker",
    date: "05 Feb 2026",
    text: "A smooth experience from start to finish. Everything is transparent.",
    image: avatar4,
  },
  {
    name: "Karan",
    occupation: "Grocery Shop Assistant",
    date: "02 Mar 2026",
    text: "Managing finances has never been this simple and stress-free.",
    image: avatar5,
  },
  {
    name: "Pratik",
    occupation: "Working Student",
    date: "19 Feb 2026",
    text: "Clean design and powerful features. Love using it daily.",
    image: avatar6,
  },
  {
    name: "Arjun",
    occupation: "Delivery Boy",
    date: "25 Feb 2026",
    text: "Real-time updates help me stay ahead financially.",
    image: avatar7,
  },
  {
    name: "Mahesh",
    occupation: "Household Worker",
    date: "11 Feb 2026",
    text: "Everything organized beautifully in one dashboard.",
    image: avatar8,
  },
];

// Moved outside — derived from a constant, no need to recreate on every render
const infiniteSlides: Testimonial[] = [
  ...testimonials,
  ...testimonials,
  ...testimonials,
];

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollDuration, setScrollDuration] = useState<number>(30);

  // Responsive scroll speed
  useEffect(() => {
    const updateDuration = () => {
      setScrollDuration(window.innerWidth <= 768 ? 22 : 30);
    };

    updateDuration();
    window.addEventListener("resize", updateDuration);
    return () => window.removeEventListener("resize", updateDuration);
  }, []);

  // Mouse glow effect — scoped to the carousel viewport, not the whole window
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cards = trackRef.current?.querySelectorAll<HTMLElement>(".testimonial-card");
      if (!cards) return;

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--mouse-x", `${x}%`);
        card.style.setProperty("--mouse-y", `${y}%`);
      });
    };

    // Scoped to carousel track instead of the whole window
    const track = trackRef.current;
    track?.addEventListener("mousemove", handleMouseMove);
    return () => track?.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleMouseEnter = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "paused";
  };

  const handleMouseLeave = () => {
    if (trackRef.current) trackRef.current.style.animationPlayState = "running";
  };

  return (
    <section className="testimonial-section">
      <div className="testimonial-bg-blob testimonial-blob-1" />
      <div className="testimonial-bg-blob testimonial-blob-2" />

      <div className="testimonial-container">
        <motion.div
          className="testimonial-heading-wrapper"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          viewport={{ once: true }}
        >
          <span className="testimonial-tag">Trusted By Thousands</span>

          <h2 className="testimonial-heading">
            Real Stories From
            <span className="testimonial-gradient"> Everyday Indians</span>
          </h2>

          <p className="testimonial-subheading">
            Discover how BadeBhaiSab is helping users rebuild confidence, manage
            money smarter, and create better financial habits.
          </p>
        </motion.div>

        <div
          className="carousel-viewport"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div
            className="carousel-track"
            ref={trackRef}
            style={{ animationDuration: `${scrollDuration}s` }}
          >
            {infiniteSlides.map((item, i) => (
              // Composite key: copy index (0/1/2) + original index avoids duplicate keys
              <div className="testimonial-card" key={`${Math.floor(i / testimonials.length)}-${i % testimonials.length}`}>
                <div className="card-3d-wrapper">
                  <div className="quote-mark">"</div>

                  <p className="testimonial-text">{item.text}</p>

                  <div className="testimonial-user">
                    <div className="testimonial-avatar">
                      <div className="avatar-card">
                        <img src={item.image} alt={`${item.name} testimonial`} />
                      </div>
                    </div>

                    <div className="testimonial-user-info">
                      <span className="testimonial-name">{item.name}</span>
                      <span className="testimonial-occupation">{item.occupation}</span>
                      <span className="testimonial-date">{item.date}</span>
                    </div>
                  </div>
                </div>

                <div className="card-glow" />
                <div className="card-particle" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}