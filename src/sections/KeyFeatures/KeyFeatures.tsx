import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import "./KeyFeatures.css";
import featureImage from "../../assets/images/rupee.png";

type Feature = {
  title: string;
  description: string;
  icon: string;
};

const features: Feature[] = [
  {
    title: "CIBIL Recovery Suite",
    description:
      "A structured roadmap to repair credit history and graduate into mainstream banking.",
    icon: "fas fa-chart-line",
  },
  {
    title: "Smart Bill Guard",
    description:
      "AI-powered system that prevents late penalties and protects your financial reputation.",
    icon: "fas fa-shield-alt",
  },
  {
    title: "Income Stabilizer",
    description:
      "Smooth out gig income volatility with predictive financial buffering.",
    icon: "fas fa-balance-scale",
  },
  {
    title: "Digital Asset Growth",
    description:
      "Automated micro-investments to help users build long-term wealth safely.",
    icon: "fas fa-chart-pie",
  },
];

const leftFeatures = features.slice(0, 2);
const rightFeatures = features.slice(2, 4);

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.92,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 20,
      duration: 0.5,
    },
  },
};

const KeyFeatures = () => {
  const leftCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const attachTilt = (card: HTMLDivElement) => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `
        perspective(900px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-4px)
      `;
    };

    const handleMouseLeave = () => {
      card.style.transform = "";
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  };

  useEffect(() => {
    const allCards = [
      ...leftCardRefs.current.filter(Boolean),
      ...rightCardRefs.current.filter(Boolean),
    ] as HTMLDivElement[];

    const cleaners = allCards.map(attachTilt);
    return () => cleaners.forEach((clean) => clean());
  }, []);

  const renderCard = (
    item: Feature,
    idx: number,
    isLeft: boolean
  ) => {
    const refs = isLeft ? leftCardRefs : rightCardRefs;

    return (
      <motion.div
        className="kf-card"
        variants={cardVariants}
        // Removed whileHover scale — conflicts with manual tilt transform
        ref={(el: HTMLDivElement | null) => { refs.current[idx] = el; }}
      >
        <div className="kf-card-inner">
          <div className="kf-card-icon">
            <i className={item.icon} />
          </div>

          <h3 className="kf-card-title">{item.title}</h3>

          <p className="kf-card-desc">{item.description}</p>
        </div>

        <div className="kf-card-shine" />
        <div className="kf-card-glow-border" />
        <div className="kf-card-particle" />
      </motion.div>
    );
  };

  return (
    <section className="key-features">
      <div className="kf-bg-blob kf-blob-1" />
      <div className="kf-bg-blob kf-blob-2" />

      <div className="kf-container">
        <div className="kf-header">
          <motion.span
            className="kf-tag"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Financial Intelligence Platform
          </motion.span>

          <motion.h2
            className="kf-title"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Powerful Features For
            <span> Smarter Financial Growth</span>
          </motion.h2>

          <motion.p
            className="kf-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Experience intelligent financial rehabilitation, predictive
            monitoring, and AI-driven systems designed to strengthen your
            financial future.
          </motion.p>
        </div>

        <div className="kf-content">
          <motion.div
            className="kf-cards-column kf-cards-left"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* key moved here, to the map level — not inside renderCard */}
            {leftFeatures.map((item, idx) => (
              <div key={`left-${idx}`}>
                {renderCard(item, idx, true)}
              </div>
            ))}
          </motion.div>

          <motion.div
            className="kf-image-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img src={featureImage} alt="Fintech Visual" />
            <div className="kf-rotating-ring" />
            <div className="kf-particle kf-particle-1" />
            <div className="kf-particle kf-particle-2" />
          </motion.div>

          <motion.div
            className="kf-cards-column kf-cards-right"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {rightFeatures.map((item, idx) => (
              <div key={`right-${idx}`}>
                {renderCard(item, idx, false)}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;