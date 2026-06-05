import { useEffect, useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import HeroSpline from "../../components/HeroSpline/HeroSpline";
import heroVideo from "../../assets/videos/hero-animation.mp4";
import "./Hero.css";

interface Slide {
  title: string;
  desc: string;
}

const slides: Slide[] = [
  {
    title: "Your Financial Identity is More Than Just a Score.",
    desc: "We look beyond the CIBIL number. Securely link your accounts to build a 360° financial profile that recognizes your potential.",
  },
  {
    title: "Build a 360° Financial Profile.",
    desc: "Connect your data securely and create a financial identity that lenders trust and respect.",
  },
  {
    title: "Unlock Credit With Confidence.",
    desc: "Our intelligent system evaluates more than numbers — it understands your real financial behavior.",
  },
  {
    title: "Empowering Your Financial Future.",
    desc: "Turn insights into opportunities and gain access to better financial solutions.",
  },
];

const HIGHLIGHT_WORDS = ["Financial", "360°", "Credit", "Empowering"];

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
    },
  },
};

const wordVariant: Variants = {
  hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const splitWords = (text: string) =>
  text.split(" ").map((w, i) => {
    const cleanWord = w.replace(/[^a-zA-Z0-9°]/g, "");
    const isHighlight = HIGHLIGHT_WORDS.includes(cleanWord);
    return (
      <motion.span
        key={`${w}-${i}`}
        variants={wordVariant}
        className={`word ${isHighlight ? "highlight-word" : ""}`}
      >
        {w}&nbsp;
      </motion.span>
    );
  });

export default function Hero() {
  const [active, setActive] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <HeroSpline />

      <div className="hero-wrapper">
        <div className="hero-left">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="hero-slide"
            >
              <motion.h1 variants={container} initial="hidden" animate="visible">
                {splitWords(slides[active].title)}
              </motion.h1>

              <motion.p
                variants={container}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.3 }}
              >
                {splitWords(slides[active].desc)}
              </motion.p>

              <motion.button
                className="hero-btn"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Connect With Us
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT — video replaces the png image */}
        <div className="hero-right">
          <motion.div
            className="hero-image-wrapper"
            initial={{ opacity: 0, x: 80, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <video
              src={heroVideo}
              className="hero-image"        /* reuses same CSS — no Hero.css changes needed */
              autoPlay
              loop
              muted
              playsInline              /* required on iOS to prevent fullscreen takeover */
              preload="auto"
            />
            <div className="hero-image-glow" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}