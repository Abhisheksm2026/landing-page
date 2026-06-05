import "./HowItWorks.css";
import { useState, useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

import debtImg from "../../assets/images/Debt-Restructuring.png";
import creditImg from "../../assets/images/Life-Credit-Line.png";
import monitorImg from "../../assets/images/Smart-Monitoring.png";
import advisoryImg from "../../assets/images/Financial-Advisory.png";

type Feature = {
  title: string;
  desc: string;
  image: string;
};

// Moved outside — static data, no need to recreate on every render
const features: Feature[] = [
  {
    title: "Debt Restructuring",
    desc: "Manage loans with smarter repayment planning.",
    image: debtImg,
  },
  {
    title: "Life Credit Line",
    desc: "Flexible access to instant financial support.",
    image: creditImg,
  },
  {
    title: "Smart Monitoring",
    desc: "AI-powered credit and portfolio insights.",
    image: monitorImg,
  },
  {
    title: "Financial Advisory",
    desc: "Expert guidance for long-term wealth growth.",
    image: advisoryImg,
  },
  {
    title: "Portfolio Tracking",
    desc: "Track stocks, MF & bank balances in one place.",
    image: debtImg,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);

  const isInView = useInView(sectionRef, {
    once: true,
    margin: "-100px",
  });

  return (
    <section ref={sectionRef} className="howitworks">
      <div className="howitworks__blur howitworks__blur-1" />
      <div className="howitworks__blur howitworks__blur-2" />

      <div className="howitworks__container">
        <motion.div
          className="howitworks__heading"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="howitworks__tag">Smart Financial Ecosystem</span>

          <h2 className="howitworks__title">
  Reimagining Finance With
  <span> AI-Powered Intelligence</span>
</h2>

<p className="howitworks__subtitle">
  Connect your financial ecosystem securely and unlock intelligent
  insights, automated monitoring, smarter credit management, and
  long-term financial growth.
</p>
        </motion.div>

        <motion.div
          className="howitworks__cards"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((item, idx) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className={`howitworks__card ${activeIndex === idx ? "active" : ""}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="howitworks__image-wrapper">
                <img src={item.image} alt={item.title} />
                <div className="howitworks__gradient" />
                <div className="howitworks__content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}