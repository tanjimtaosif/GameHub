import { Link, NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import SiteContainer from "./SiteContainer";
import logo from "../assets/gamehub_icon.png";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "motion/react";
import { FaBars, FaTimes, FaHome, FaCompass, FaSignOutAlt, FaUser } from "react-icons/fa";

const NavItem = ({ to, children, onClick }) => (
    <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
            `h-9 inline-flex items-center px-3 rounded-md text-sm leading-none transition-colors
       outline-none focus:ring-2 focus:ring-cyan-400/40
       ${isActive ? "bg-white/15" : "hover:bg-white/10"}`
        }
    >
        <span className="inline-flex items-center gap-2">{children}</span>
    </NavLink>
);

export default function Navbar() {
    const { user, logout } = useAuth();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [pfpBroken, setPfpBroken] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
            toast.info("You’ve been logged out successfully!");
            navigate("/");
        } catch (e) {
            toast.error("Something went wrong while logging out.");
            console.error(e);
        }
    };

    return (
        <header
            className={`sticky top-0 z-40 backdrop-blur border-b border-white/10
                  ${scrolled ? "shadow-[0_5px_30px_rgba(34,211,238,0.12)]" : ""}
                  bg-[#0b0b0f]/70`}
        >
            {/* Top bar aligned via SiteContainer */}
            <SiteContainer>
                <nav className="h-16 flex items-center justify-between gap-4">
                    {/* Logo */}
                    <Link
                        to="/"
                        className="shrink-0 flex items-center gap-2 focus:outline-none"
                    >
                        <img src={logo} alt="Gamehub" className="w-8 h-8 object-contain" />
                        <span className="font-semibold tracking-wide">Gamehub</span>
                    </Link>

                    {/* Desktop */}
                    <div className="hidden md:flex items-center gap-2">
                        <NavItem to="/"><FaHome /> Home</NavItem>
                        <NavItem to="/discover"><FaCompass /> Discover</NavItem>

                        {!user ? (
                            <>
                                <NavItem to="/login">Login</NavItem>
                                <NavItem to="/register">Register</NavItem>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={handleLogout}
                                    className="h-9 inline-flex items-center gap-2 px-3 rounded-md
                             bg-white/10 hover:bg-white/15 border border-white/10
                             focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                                >
                                    <FaSignOutAlt /> Logout
                                </button>

                                {/* Profile with fallback icon */}
                                <button
                                    onClick={() => navigate("/my-profile")}
                                    className="h-9 w-9 grid place-items-center rounded-full
                             focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                                    aria-label="Open profile"
                                >
                                    {user?.photoURL && !pfpBroken ? (
                                        <img
                                            src={user.photoURL}
                                            alt="profile"
                                            className="w-9 h-9 rounded-full border border-white/15
                                 shadow-[0_0_20px_rgba(34,211,238,0.35)] object-cover"
                                            referrerPolicy="no-referrer"
                                            onError={() => setPfpBroken(true)}
                                        />
                                    ) : (
                                        <span className="w-9 h-9 rounded-full border border-white/15 bg-white/10 grid place-items-center">
                                            <FaUser />
                                        </span>
                                    )}
                                </button>
                            </>
                        )}
                    </div>

                    {/* Mobile toggle */}
                    <button
                        className="md:hidden h-9 w-9 grid place-items-center rounded hover:bg-white/10
                       focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                        onClick={() => setOpen((v) => !v)}
                        aria-label="Toggle Menu"
                        aria-expanded={open}
                    >
                        {open ? <FaTimes /> : <FaBars />}
                    </button>
                </nav>
            </SiteContainer>

            {/* Mobile sheet also aligned via SiteContainer */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden border-t border-white/10 bg-[#0b0b0f]/95"
                    >
                        <SiteContainer>
                            <div className="py-3 flex flex-col gap-2">
                                <NavItem to="/" onClick={() => setOpen(false)}><FaHome /> Home</NavItem>
                                <NavItem to="/discover" onClick={() => setOpen(false)}><FaCompass /> Discover</NavItem>

                                {!user ? (
                                    <>
                                        <NavItem to="/login" onClick={() => setOpen(false)}>Login</NavItem>
                                        <NavItem to="/register" onClick={() => setOpen(false)}>Register</NavItem>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            onClick={async () => { await handleLogout(); setOpen(false); }}
                                            className="text-left h-9 inline-flex items-center gap-2 px-3 rounded hover:bg-white/10
                                 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                                        >
                                            <FaSignOutAlt /> Logout
                                        </button>
                                        <button
                                            onClick={() => { setOpen(false); navigate("/my-profile"); }}
                                            className="text-left h-9 inline-flex items-center gap-2 px-3 rounded hover:bg-white/10
                                 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                                        >
                                            <FaUser /> Profile
                                        </button>
                                    </>
                                )}
                            </div>
                        </SiteContainer>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
