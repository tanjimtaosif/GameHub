import { Link, useLocation } from "react-router-dom";

const LABELS = {
    "": "Home",
    home: "Home",
    discover: "Discover",
    login: "Login",
    register: "Register",
    forgot: "Reset Password",
    "my-profile": "My Profile",
    "update-profile": "Update Profile",
    games: "Games",
};

const prettify = (seg = "") =>
    seg.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());

export default function Breadcrumbs() {
    const location = useLocation();
    const { pathname, state } = location;
    const parts = pathname.split("/").filter(Boolean); // e.g. ["games", "123"]
    const from = state?.from;          // "home" | "discover" (set from cards)
    const gameTitle = state?.title;    // passed game title

    if (parts.length === 0) return null;

    // Build crumbs after "Home"
    const crumbs = [];
    let hasGamesSegment = parts.includes("games");

    for (let i = 0; i < parts.length; i++) {
        const seg = parts[i];
        const isLast = i === parts.length - 1;
        const path = "/" + parts.slice(0, i + 1).join("/");

        // Special handling for /games/:id
        if (seg === "games") {
            // If user came from Discover, show Discover instead of "Games"
            if (from === "discover") {
                crumbs.push({ to: "/discover", label: "Discover" });
            }
            // If from Home or unknown: do not show "Games"
            continue;
        }

        // If this is the id segment inside /games/:id
        if (hasGamesSegment && isLast) {
            crumbs.push({ to: undefined, label: gameTitle || "Details" });
            continue;
        }

        // Normal segments
        const label = LABELS[seg] || prettify(seg);
        crumbs.push({ to: isLast ? undefined : path, label });
    }

    // Fallback when directly opening /games/:id (no state.from/title)
    if (parts[0] === "games" && !from) {
        // Ensure Discover appears before Details
        const alreadyHasDiscover = crumbs.some((c) => c.label === "Discover");
        if (!alreadyHasDiscover) {
            crumbs.unshift({ to: "/discover", label: "Discover" });
        }
        // Ensure last label isn't empty
        if (!crumbs.length || !crumbs[crumbs.length - 1].label) {
            crumbs.push({ to: undefined, label: "Details" });
        }
    }

    return (
        <div className="mb-4 text-xs md:text-sm flex flex-wrap gap-1 opacity-90">
            <Link
                to="/"
                className="text-[#22d3ee] hover:underline text-sm md:text-base"
            >
                Home
            </Link>


            {crumbs.length > 0 && <span className="text-white/50">›</span>}

            {crumbs.map((c, idx) => {
                const isLast = idx === crumbs.length - 1;
                return (
                    <span key={`${c.label}-${idx}`} className="flex items-center gap-1">
                        {c.to ? (
                            <Link
                                to={c.to}
                                state={state} // keep original state when navigating back
                                className="text-[#22d3ee] hover:underline text-sm md:text-base"
                            >
                                {c.label}
                            </Link>
                        ) : (
                            <span className="text-white/80 text-sm md:text-base">{c.label}</span>
                        )}
                        {!isLast && <span className="text-white/50 mx-1">›</span>}
                    </span>
                );
            })}
        </div>
    );
}
