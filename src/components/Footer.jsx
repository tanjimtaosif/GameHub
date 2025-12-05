import SiteContainer from "./SiteContainer";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { SiTailwindcss, SiFirebase } from "react-icons/si";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative border-t border-white/10 bg-[#0b0b0f]/70 mt-12">
            {/* Neon mesh background */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(800px_400px_at_50%_-10%,rgba(139,92,246,.18),transparent_60%)]" />

            <SiteContainer>
                <div className="py-8 text-sm relative z-10">
                    {/* Top section */}
                    <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
                        {/* Brand / Description */}
                        <div className="text-center md:text-left">
                            <div className="text-xl font-semibold tracking-wide">Gamehub</div>
                            <p className="opacity-80 mt-1">
                                Discover, track and dive into your favorite games.
                            </p>

                            {/* Social icons */}
                            <div className="flex items-center justify-center md:justify-start gap-3 mt-3">
                                <a
                                    href="https://www.facebook.com/tanjim.taosif.2024"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded bg-white/10 hover:bg-white/15 border border-white/10"
                                    aria-label="Facebook"
                                >
                                    <FaFacebookF />
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/tanjimtaosif/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded bg-white/10 hover:bg-white/15 border border-white/10"
                                    aria-label="LinkedIn"
                                >
                                    <FaLinkedinIn />
                                </a>

                                <a
                                    href="https://github.com/tanjimtaosif"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 rounded bg-white/10 hover:bg-white/15 border border-white/10"
                                    aria-label="GitHub"
                                >
                                    <FaGithub />
                                </a>
                            </div>
                        </div>

                        {/* Footer navigation links */}
                        <div className="flex items-center gap-6 opacity-90">
                            <a className="hover:text-[#22d3ee] transition-colors" href="#">
                                Privacy
                            </a>
                            <a className="hover:text-[#22d3ee] transition-colors" href="#">
                                Terms
                            </a>
                            <a className="hover:text-[#22d3ee] transition-colors" href="#">
                                Support
                            </a>
                        </div>
                    </div>

                    {/* Bottom credits */}
                    <div className="mt-6 pt-4 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
                        <div className="opacity-80">© {year} Gamehub</div>

                        <div className="opacity-70 text-xs flex items-center gap-2">
                            <span>Developed by</span>
                            <strong className="text-white">Md. Tanjim Mahtab Taosif</strong>
                            <span className="hidden sm:inline">— Built with</span>

                            <div className="flex items-center gap-3 ml-2 text-base">
                                <a
                                    href="https://react.dev/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#22d3ee] hover:opacity-80"
                                    aria-label="React"
                                >
                                    <FaReact />
                                </a>

                                <a
                                    href="https://tailwindcss.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#38bdf8] hover:opacity-80"
                                    aria-label="Tailwind CSS"
                                >
                                    <SiTailwindcss />
                                </a>

                                <a
                                    href="https://firebase.google.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#fbbc04] hover:opacity-80"
                                    aria-label="Firebase"
                                >
                                    <SiFirebase />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </SiteContainer>
        </footer>
    );
}
