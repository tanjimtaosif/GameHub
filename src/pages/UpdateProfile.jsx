import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { FaUserAlt, FaImage, FaSave } from "react-icons/fa";
import { cleanError } from "../utils/helpers";

export default function UpdateProfile() {
    const { user, updateUser } = useAuth();
    const [name, setName] = useState("");
    const [photoURL, setPhotoURL] = useState("");
    const [loading, setLoading] = useState(false);
    const nav = useNavigate();

    useEffect(() => {
        if (user) {
            setName(user.displayName || "");
            setPhotoURL(user.photoURL || "");
        }
    }, [user]);

    const onSubmit = async (e) => {
        e.preventDefault();

        if (!name.trim()) {
            toast.info("Please enter your name");
            return;
        }

        setLoading(true);
        try {
            await updateUser(name.trim(), photoURL.trim());
            toast.success("Profile updated successfully!");
            nav("/my-profile");
        } catch (e) {
            toast.error(cleanError(e));
        } finally {
            setLoading(false);
        }
    };

    // If preview image fails (LinkedIn or protected CDN), clear it and show icon
    const handleImgError = () => {
        setPhotoURL("");
        toast.info("That image URL can’t be loaded here. Please choose another one.");
    };

    return (
        <title>Update Profile | Gamehub</title>,
        <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto mt-10 bg-white/5 border border-white/10 rounded-xl p-6 space-y-4 backdrop-blur-sm"
        >
            <h1 className="text-3xl font-semibold text-center">Update Profile</h1>

            {/* Avatar preview */}
            <div className="flex items-center gap-4">
                {photoURL || user?.photoURL ? (
                    <img
                        src={photoURL || user?.photoURL}
                        alt="profile preview"
                        className="w-16 h-16 rounded-full border border-white/10 object-cover"
                        referrerPolicy="no-referrer"
                        onError={handleImgError}
                    />
                ) : (
                    <div className="w-16 h-16 rounded-full border border-white/10 bg-black/40 flex items-center justify-center">
                        <FaUserAlt className="text-white/70 text-xl" />
                    </div>
                )}
                <div className="text-sm text-white/75">This is how your avatar will look.</div>
            </div>

            {/* Name */}
            <div className="relative">
                <FaUserAlt className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" />
                <input
                    className="w-full pl-9 pr-3 py-2 rounded bg-black/40 border border-white/10 placeholder-white/60 focus:border-cyan-400 outline-none"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                />
            </div>

            {/* Photo URL */}
            <div className="relative">
                <FaImage className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" />
                <input
                    className="w-full pl-9 pr-3 py-2 rounded bg-black/40 border border-white/10 placeholder-white/60 focus:border-cyan-400 outline-none"
                    placeholder="Photo URL (optional)"
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                    type="url"
                    autoComplete="photo"
                />
            </div>

            {/* Submit */}
            <button
                type="submit"
                disabled={loading}
                className={`w-full py-2 rounded border border-white/10 font-medium inline-flex items-center justify-center gap-2 ${loading ? "bg-white/10 text-white/60 cursor-not-allowed" : "bg-white/10 hover:bg-white/15"
                    }`}
            >
                <FaSave />
                {loading ? "Saving…" : "Update Information"}
            </button>
        </motion.form>
    );
}
