import { motion } from "motion/react";
export default function HoverLift({ children }) {
  return (
    <motion.div whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }}>
      {children}
    </motion.div>
  );
}
