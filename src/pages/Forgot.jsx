import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { motion } from "motion/react";
import { FaEnvelope, FaKey } from "react-icons/fa";
import { cleanError } from "../utils/helpers";

export default function Forgot() {
    const { state } = useLocation();
    const { sendReset } = useAuth();
    const [email, setEmail] = useState(state?.email || "");
    const [loading, setLoading] = useState(false);

    const onReset = async () => {
        if (!email) return toast.info("Please enter your email address");
        setLoading(true);
        try {
            await sendReset(email.trim());
            toast.success("Password reset link sent!");
            window.open("https://mail.google.com/", "_blank", "noopener,noreferrer");
        } catch (e) {
            toast.error(cleanError(e));
        } finally {
            setLoading(false);
        }
    };

    return (
        <title>Reset Password | Gamehub</title>,
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto mt-10 bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm"
        >
            <h1 className="text-3xl font-semibold mb-6 text-center">Reset Password</h1>

            {/* Email Field */}
            <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" />
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded bg-black/40 border border-white/10 placeholder-white/60 focus:border-cyan-400 outline-none"
                />
            </div>

            {/* Reset Button */}
            <button
                onClick={onReset}
                disabled={loading}
                className={`w-full mt-5 py-2 rounded border border-white/10 font-medium flex items-center justify-center gap-2 ${loading
                    ? "bg-white/10 text-white/60 cursor-not-allowed"
                    : "bg-white/10 hover:bg-white/15"
                    }`}
            >
                <FaKey /> {loading ? "Sending..." : "Send Reset Link"}
            </button>

            {/* Back to Login link */}
            <div className="text-sm mt-5 text-white/80 text-center">
                Remember your password?{" "}
                <Link to="/login" className="underline hover:text-cyan-400">
                    Back to Login
                </Link>
            </div>
        </motion.div>
    );
}
