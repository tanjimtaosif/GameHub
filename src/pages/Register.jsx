import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { motion } from "motion/react";
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { cleanError } from "../utils/helpers";

const validPassword = (p = "") => /[A-Z]/.test(p) && /[a-z]/.test(p) && p.length >= 6;

export default function Register() {
    const { register, loginWithGoogle } = useAuth();
    const [name, setName] = useState("");
    const [photoURL, setPhotoURL] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(false);
    const [checking, setChecking] = useState(false);
    const nav = useNavigate();

    // Validate photoURL when user pastes or changes it
    useEffect(() => {
        if (!photoURL) return;
        const img = new Image();
        setChecking(true);

        img.onload = () => setChecking(false);
        img.onerror = () => {
            setChecking(false);
            toast.warn("The photo URL could not be loaded. Please check your link.");
            setPhotoURL(""); // clear invalid
        };
        img.src = photoURL;
    }, [photoURL]);

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!name || !email || !password)
            return toast.info("Please fill in name, email and password.");
        if (!validPassword(password))
            return toast.info("Password must have 1 uppercase, 1 lowercase, and be at least 6 characters.");

        setLoading(true);
        try {
            await register(name.trim(), email.trim(), password, photoURL.trim());
            toast.success("Account created! Welcome 🎮");
            nav("/");
        } catch (e) {
            toast.error(cleanError(e));
        } finally {
            setLoading(false);
        }
    };

    const onGoogle = async () => {
        setLoading(true);
        try {
            await loginWithGoogle();
            toast.success("Signed in with Google!");
            nav("/");
        } catch (e) {
            toast.error(cleanError(e));
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <title>Register account | Gamehub</title>
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md mx-auto mt-10 bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm"
            >
                <h1 className="text-3xl font-semibold mb-6 text-center">Create account</h1>

                <form onSubmit={onSubmit} className="space-y-4">
                    {/* Name */}
                    <input
                        type="text"
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 placeholder-white/60 focus:border-cyan-400 outline-none"
                        autoComplete="name"
                    />

                    {/* Photo URL */}
                    <input
                        type="url"
                        placeholder="Photo URL (optional)"
                        value={photoURL}
                        onChange={(e) => setPhotoURL(e.target.value)}
                        className={`w-full px-3 py-2 rounded bg-black/40 border ${checking ? "border-yellow-400" : "border-white/10"
                            } placeholder-white/60 focus:border-cyan-400 outline-none`}
                        autoComplete="photo"
                    />
                    {checking && <p className="text-xs text-yellow-400 -mt-2">Checking photo link...</p>}

                    {/* Email */}
                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3 py-2 rounded bg-black/40 border border-white/10 placeholder-white/60 focus:border-cyan-400 outline-none"
                        autoComplete="email"
                    />

                    {/* Password with show/hide toggle */}
                    <div className="relative">
                        <input
                            type={show ? "text" : "password"}
                            placeholder="Password (A–Z, a–z, 6+ chars)"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 pr-12 py-2 rounded bg-black/40 border border-white/10 placeholder-white/60 focus:border-cyan-400 outline-none"
                            autoComplete="new-password"
                        />
                        <button
                            type="button"
                            onClick={() => setShow((v) => !v)}
                            aria-label={show ? "Hide password" : "Show password"}
                            className="absolute inset-y-0 right-2 z-10 grid place-items-center px-2 text-white/80 hover:text-white focus:outline-none"
                        >
                            {show ? <FaEyeSlash className="text-lg md:text-xl" /> : <FaEye className="text-lg md:text-xl" />}
                        </button>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-2 rounded border border-white/10 font-medium ${loading ? "bg-white/10 text-white/60 cursor-not-allowed" : "bg-white/10 hover:bg-white/15"
                            }`}
                    >
                        {loading ? "Creating account…" : "Register"}
                    </button>
                </form>

                {/* Google */}
                <button
                    onClick={onGoogle}
                    disabled={loading}
                    className="w-full mt-4 py-2 rounded bg-white text-black flex items-center justify-center gap-2 hover:opacity-90"
                    aria-label="Continue with Google"
                >
                    <FcGoogle /> Continue with Google
                </button>

                {/* Link to login */}
                <div className="text-sm mt-5 text-white/80 text-center">
                    Already have an account?{" "}
                    <Link to="/login" className="underline hover:text-cyan-400">
                        Login
                    </Link>
                </div>
            </motion.div>
        </>
    );
}
