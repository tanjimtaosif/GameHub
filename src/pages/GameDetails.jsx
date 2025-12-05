import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "../components/Loader";
import { motion } from "motion/react";
import { toast } from "react-toastify";
import { cleanError, openExternalLink } from "../utils/helpers";
import {
    FaGamepad,
    FaStar,
    FaUserAlt,
    FaLink,
    FaDownload,
    FaArrowLeft,
} from "react-icons/fa";

const FALLBACK_IMG =
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1400&auto=format&fit=crop";

/* Skeleton placeholder while loading */
function DetailsSkeleton() {
    return (
        <div className="grid lg:grid-cols-2 gap-6 animate-pulse">
            <div className="rounded-xl overflow-hidden border border-white/10 bg-white/5 h-64 md:h-96" />
            <div className="space-y-3">
                <div className="h-7 w-2/3 bg-white/10 rounded" />
                <div className="h-5 w-1/3 bg-white/10 rounded" />
                <div className="h-16 w-full bg-white/10 rounded" />
                <div className="h-10 w-1/2 bg-white/10 rounded" />
            </div>
        </div>
    );
}

export default function GameDetails() {
    const { id } = useParams();
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch game by ID
    useEffect(() => {
        setLoading(true);
        fetch("/games.json")
            .then((r) => r.json())
            .then((list) => setGame(list.find((g) => String(g.id) === String(id)) || null))
            .catch((e) => toast.error(cleanError(e)))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <DetailsSkeleton />;

    if (!game)
        return (
            <div className="p-6 rounded-xl border border-white/10 bg-white/5">
                Game not found. <Link to="/" className="underline">Go back</Link>
            </div>
        );

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            toast.success("Link copied to clipboard!");
        } catch {
            toast.error("Could not copy link");
        }
    };

    return (
        <title>{game.title} | Gamehub</title>,
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid lg:grid-cols-2 gap-6"
        >
            {/* Left: Game image */}
            <div className="group rounded-xl overflow-hidden border border-white/10 relative">
                <img
                    src={game.coverPhoto}
                    alt={game.title}
                    onError={(e) => (e.currentTarget.src = FALLBACK_IMG)}
                    className="w-full h-full object-cover max-h-[28rem] transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>

            {/* Right: Game details */}
            <div>
                <h1 className="text-3xl font-semibold flex items-center gap-2">
                    <FaGamepad className="text-cyan-400" /> {game.title}
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-white/85 text-sm">
                    <span className="flex items-center gap-1 px-2 py-1 rounded bg-white/10 border border-white/10">
                        <FaGamepad className="text-cyan-400" /> {game.category}
                    </span>
                    <span className="flex items-center gap-1 text-amber-300">
                        <FaStar /> {game.ratings}
                    </span>
                    <span className="flex items-center gap-1">
                        <FaUserAlt className="text-lime-400" /> {game.developer}
                    </span>
                </div>

                <p className="mt-5 text-white/90 leading-relaxed">{game.description}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                    <button
                        onClick={() => openExternalLink(game.downloadLink)}
                        className="flex items-center gap-2 px-4 py-2 rounded bg-white text-black font-medium hover:opacity-90"
                    >
                        <FaDownload /> Install / Visit
                    </button>

                    <button
                        onClick={handleCopyLink}
                        className="flex items-center gap-2 px-4 py-2 rounded border border-white/10 hover:bg-white/10"
                        aria-label="Copy page link"
                    >
                        <FaLink /> Copy Link
                    </button>

                    <Link
                        to="/"
                        className="flex items-center gap-2 px-4 py-2 rounded border border-white/10 hover:bg-white/10"
                    >
                        <FaArrowLeft /> Back
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
