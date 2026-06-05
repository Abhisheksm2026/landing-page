import { ReactNode } from "react";
import { motion } from "framer-motion";

type SlideUpProps = {
  children: ReactNode;
};

export default function SlideUp({ children }: SlideUpProps): JSX.Element {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}