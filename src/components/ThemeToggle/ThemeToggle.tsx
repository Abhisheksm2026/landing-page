import { motion } from "framer-motion";
import "./ThemeToggle.css";

const ThemeToggle: React.FC = () => {

  return (
    <button
      className="theme-toggle dark"
      aria-label="Dark mode enabled"
    >
      <div className="toggle-track">

        <motion.div
          className="toggle-knob"
          layout
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <motion.div
            className="toggle-icon"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.8 }}
          >
            🌙
          </motion.div>
        </motion.div>

        <span className="toggle-label">
          DARK MODE
        </span>

      </div>
    </button>
  );
};

export default ThemeToggle;