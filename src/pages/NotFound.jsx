import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { FaExclamationTriangle, FaArrowLeft } from "react-icons/fa";

export default function NotFound() {

    return (
        <title>404 Not Found | Gamehub</title>,
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid place-items-center min-h-[70vh] text-center"
        >
            <div className="p-6 rounded-xl border border-white/10 bg-white/5 max-w-md">
                <div className="flex justify-center mb-3">
                    <FaExclamationTriangle className="text-yellow-400 text-5xl" />
                </div>

                <h1 className="text-6xl font-bold text-white">404</h1>
                <p className="mt-3 text-white/80 text-lg">Oops! Page not found.</p>
                <p className="text-sm text-white/60 mt-1">
                    The page you’re looking for doesn’t exist or was moved.
                </p>

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded border border-white/10 hover:bg-white/10"
                >
                    <FaArrowLeft /> Go Home
                </Link>
            </div>
        </motion.div>
    );
}
