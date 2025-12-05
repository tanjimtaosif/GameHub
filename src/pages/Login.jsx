import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { motion } from "motion/react";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { cleanError } from "../utils/helpers";

export default function Login() {
    const { login, loginWithGoogle } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state?.from?.pathname || "/";

    const onSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) return toast.info("Please enter email and password.");

        setLoading(true);
        try {
            await login(email.trim(), password);
            toast.success("Welcome back!");
            navigate(from, { replace: true });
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
            navigate(from, { replace: true });
        } catch (e) {
            toast.error(cleanError(e));
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <title>Log In | Gamehub</title>
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md mx-auto mt-10 bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm"
            >
                <h1 className="text-3xl font-semibold mb-6 text-center">Log In</h1>

                <form onSubmit={onSubmit} className="space-y-4">
                    {/* Email */}
                    <div className="relative">
                        <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" />
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 rounded bg-black/40 border border-white/10 placeholder-white/60 focus:border-cyan-400 outline-none"
                            autoComplete="email"
                        />
                    </div>

                    {/* Password with show/hide */}
                    <div className="relative">
                        <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" />
                        <input
                            type={show ? "text" : "password"}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-9 pr-12 py-2 rounded bg-black/40 border border-white/10 placeholder-white/60 focus:border-cyan-400 outline-none"
                            autoComplete="current-password"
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
                        {loading ? "Logging in…" : "Login"}
                    </button>
                </form>

                {/* Google */}
                <button
                    type="button"
                    onClick={onGoogle}
                    disabled={loading}
                    className="w-full mt-4 py-2 rounded bg-white text-black hover:opacity-90 inline-flex items-center justify-center gap-2"
                    aria-label="Continue with Google"
                >
                    <FcGoogle className="text-lg" />
                    Continue with Google
                </button>

                {/* Links */}
                <div className="flex justify-between text-sm mt-5 text-white/80">
                    <button
                        onClick={() => navigate("/forgot", { state: { email } })}
                        className="underline hover:text-cyan-400"
                    >
                        Forgot password?
                    </button>
                    <Link to="/register" className="underline hover:text-cyan-400">
                        Register
                    </Link>
                </div>
            </motion.div>
        </>
    );
}
