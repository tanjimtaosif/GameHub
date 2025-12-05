import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { FaUserCircle, FaEdit, FaSignOutAlt } from "react-icons/fa";
import { toast } from "react-toastify";

export default function MyProfile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            toast.info("Logged out successfully!");
            navigate("/login");
        } catch {
            toast.error("Error logging out. Please try again.");
        }
    };

    return (
        <title>My Profile | Gamehub</title>,
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mt-10"
        >
            <div className="p-6 rounded-xl border border-white/10 bg-white/5 max-w-xl w-full backdrop-blur-sm">
                <div className="flex items-center gap-4">
                    {user?.photoURL ? (
                        <img
                            src={user.photoURL}
                            alt="profile"
                            className="w-16 h-16 rounded-full border border-white/10 object-cover"
                        />
                    ) : (
                        <FaUserCircle className="w-16 h-16 opacity-70" />
                    )}

                    <div>
                        <div className="text-xl font-semibold">
                            {user?.displayName || "No name"}
                        </div>
                        <div className="text-white/80 text-sm">{user?.email}</div>
                    </div>
                </div>

                <div className="mt-6 flex gap-3">
                    <Link
                        to="/update-profile"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded bg-white/10 hover:bg-white/15 border border-white/10"
                    >
                        <FaEdit /> Update
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded border border-white/10 hover:bg-white/10 text-red-400 hover:text-red-300"
                    >
                        <FaSignOutAlt /> Logout
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
