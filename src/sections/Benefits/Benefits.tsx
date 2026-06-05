import "./Benefits.css";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef, useEffect } from "react";

/* ==============================================
   TYPES
============================================== */

type Step = {
  title: string;
  desc: string;
  icon: string;
  stepNumber: number;
};

/* ==============================================
   STATIC DATA
============================================== */

const steps: Step[] = [
  {
    stepNumber: 1,
    title: "Create Your 360° Identity",
    desc:
      "We go beyond CIBIL by analyzing your actual income patterns, assets flow, and liability cycles. We build a financial identity that reflects your true potential.",
    icon: "fas fa-id-card",
  },
  {
    stepNumber: 2,
    title: "Continuous Engagement",
    desc:
      "Use AI-powered financial guidance and personalized insights to improve your financial habits and stay on track toward your goals.",
    icon: "fas fa-brain",
  },
  {
    stepNumber: 3,
    title: "Targeted Financial Support",
    desc:
      "Get smart restructuring plans, liability management, and intelligent recommendations designed to reduce financial stress.",
    icon: "fas fa-bullseye",
  },
  {
    stepNumber: 4,
    title: "Smart Health Assessment",
    desc:
      "Track your financial wellness with intelligent monitoring, risk analysis, and predictive insights before problems escalate.",
    icon: "fas fa-heartbeat",
  },
];

/* ==============================================
   ANIMATION VARIANTS
============================================== */

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Benefits() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-10%", "10%"]
  );

  const glowY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-5%", "15%"]
  );

  /* ==============================================
     3D TILT EFFECT
  ============================================== */

  useEffect(() => {
    const cards = cardRefs.current.filter(
      Boolean
    ) as HTMLDivElement[];

    const cleanupFns: (() => void)[] = [];

    cards.forEach((card) => {
      const handleMouseMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 18;

        card.style.transform = `
          perspective(1200px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          translateY(-6px)
        `;
      };

      const handleMouseLeave = () => {
        card.style.transform = "";
      };

      card.addEventListener("mousemove", handleMouseMove);

      card.addEventListener(
        "mouseleave",
        handleMouseLeave
      );

      cleanupFns.push(() => {
        card.removeEventListener(
          "mousemove",
          handleMouseMove
        );

        card.removeEventListener(
          "mouseleave",
          handleMouseLeave
        );
      });
    });

    return () => {
      cleanupFns.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="benefits"
    >
      <motion.div
        className="benefits__background"
        style={{ y: bgY }}
      />

      <motion.div
        className="benefits__glow"
        style={{ y: glowY }}
      />

      <div className="benefits__orb benefits__orb-1"></div>
      <div className="benefits__orb benefits__orb-2"></div>

      <div className="benefits__container">

        {/* ===== HEADING SECTION ===== */}

        <motion.div
          className="benefits__heading-wrapper"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="benefits__tag">
            Financial Intelligence Platform
          </span>

          <h2 className="benefits__title">
            Rebuilding Your Financial
            <span> Future with Intelligence</span>
          </h2>

          <p className="benefits__subtitle">
            Bade Bhaisab combines AI-powered
            financial analysis, smart monitoring,
            and personalized interventions to help
            you improve financial stability,
            reduce liabilities, and unlock better
            opportunities with confidence.
          </p>
        </motion.div>

        {/* ===== CARDS ===== */}

        <motion.div
          className="benefits__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          {steps.map((item, idx) => (
            <motion.div
              key={item.title}
              className="benefits__card"
              variants={cardVariants}

              /*
                IMPORTANT FIX:
                Removed scale hover because
                it conflicts with manual
                transform tilt effect.
              */

              whileHover={{ y: -6 }}

              transition={{
                type: "spring",
                stiffness: 300,
                damping: 15,
              }}

              ref={(el: HTMLDivElement | null) => {
                cardRefs.current[idx] = el;
              }}
            >
              <div className="benefits__card-inner">

                <div className="benefits__step-badge">
                  {item.stepNumber}
                </div>

                <div className="benefits__card-icon">
                  <i className={item.icon}></i>
                </div>

                <h3 className="benefits__card-title">
                  {item.title}
                </h3>

                <p className="benefits__card-desc">
                  {item.desc}
                </p>

              </div>

              <div className="benefits__card-border"></div>
              <div className="benefits__card-particle"></div>
              <div className="benefits__card-shine"></div>

            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}