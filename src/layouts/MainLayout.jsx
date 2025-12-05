import { useEffect, useState, useMemo } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SiteContainer from "../components/SiteContainer";
import useDynamicTitleFromPath from "../hooks/useDynamicTitleFromPath";
import Breadcrumbs from "../components/Breadcrumbs";
import IntroReveal from "../components/IntroReveal";
import { motion } from "motion/react";

export default function MainLayout() {
    // Dynamic document title from route path
    useDynamicTitleFromPath("Gamehub");

    // Show intro once per session
    const [introDone, setIntroDone] = useState(
        typeof window !== "undefined" && sessionStorage.getItem("introSeen") === "1"
    );

    useEffect(() => {
        if (!introDone) return;
        sessionStorage.setItem("introSeen", "1");
    }, [introDone]);

    const prefersReduced = useMemo(
        () =>
            typeof window !== "undefined" &&
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
        []
    );

    return (
        <div className="min-h-screen bg-[#0b0b0f] text-[#f7f7f7] flex flex-col font-[Poppins] relative overflow-hidden overflow-x-hidden">
            {/* Skip link for keyboard users */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50
                 focus:bg-white focus:text-black focus:px-3 focus:py-2 focus:rounded"
            >
                Skip to content
            </a>

            {/* Subtle moving background gradient */}
            <motion.div
                className="absolute inset-0 -z-10
                   bg-[radial-gradient(circle_at_20%_30%,rgba(139,92,246,0.14),transparent_60%),radial-gradient(circle_at_80%_70%,rgba(34,211,238,0.10),transparent_55%)]"
                animate={
                    prefersReduced ? {} : { backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }
                }
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />

            {/* Intro overlay (only shows once per session and skipped if reduced motion) */}
            {!introDone && !prefersReduced && (
                <IntroReveal onComplete={() => setIntroDone(true)} />
            )}

            {/* Header (slide-in) */}
            <motion.header
                initial={prefersReduced ? {} : { y: -40, opacity: 0 }}
                animate={prefersReduced ? {} : { y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                <Navbar />
            </motion.header>

            {/* Page Content (blur + fade-in) */}
            <main id="main-content" className="flex-1 py-8 md:py-12">
                <SiteContainer>
                    <Breadcrumbs className="mb-6" />

                    <motion.div
                        initial={prefersReduced ? {} : { opacity: 0, filter: "blur(10px)" }}
                        animate={prefersReduced ? {} : { opacity: 1, filter: "blur(0px)" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-10"
                    >
                        <Outlet />
                    </motion.div>
                </SiteContainer>
            </main>

            {/* Footer (slide-up) */}
            <motion.footer
                initial={prefersReduced ? {} : { y: 40, opacity: 0 }}
                animate={prefersReduced ? {} : { y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
            >
                <Footer />
            </motion.footer>

            {/* Glow edge */}
            <div
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px]
                    bg-gradient-to-r from-[#8b5cf6] via-[#22d3ee] to-[#84cc16] blur-sm opacity-60"
            />
        </div>
    );
}
