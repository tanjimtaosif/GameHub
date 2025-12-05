import { motion } from "motion/react";
import logo from "../assets/gamehub_icon.png";

export default function IntroReveal({ onComplete }) {
    // Keep the overlay alive long enough for both logo and fade
    return (
        <motion.div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0b0b0f]"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 1.2, delay: 1 }} 
            onAnimationComplete={onComplete}
            // Reduced motion
            style={{
                animationPlayState:
                    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
                        ? "paused"
                        : "running",
            }}
        >
            <motion.img
                src={logo}
                alt="Gamehub"
                className="w-24 h-24"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
            />
        </motion.div>
    );
}
