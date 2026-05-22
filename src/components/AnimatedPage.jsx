import { motion } from "framer-motion";

export default function AnimatedPage({ children, className = "" }) {
  return (
    <motion.main
      className={className}
      initial={{ opacity: 0, y: 24, scale: 0.996 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -14, scale: 0.998 }}
      transition={{ duration: 0.64, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.main>
  );
}
