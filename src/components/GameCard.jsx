import HoverLift from "./motion/HoverLift";
import { useNavigate } from "react-router-dom";
import { FaStar, FaExternalLinkAlt } from "react-icons/fa";
import { truncateText, openExternalLink } from "../utils/helpers";

export default function GameCard({ game, origin = "home" }) {
    const navigate = useNavigate();

    const goToDetails = () => {
        navigate(`/games/${game.id}`, {
            state: { title: game.title, from: origin },
        });
    };

    return (
        <HoverLift>
            <div
                className="cursor-pointer group rounded-xl overflow-hidden border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
                onClick={goToDetails}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && goToDetails()}
            >
                {/* Cover Image */}
                <div className="relative">
                    <img
                        src={game.coverPhoto}
                        alt={game.title}
                        className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2 left-2 px-2 py-1 text-xs rounded bg-black/60 border border-white/10 backdrop-blur-sm">
                        {game.category}
                    </span>
                </div>

                {/* Info */}
                <div className="p-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-semibold truncate max-w-[70%]">{game.title}</h3>
                        <div className="text-amber-400 flex items-center gap-1 text-sm">
                            <FaStar className="opacity-90" /> {game.ratings}
                        </div>
                    </div>

                    <p className="mt-1 text-sm text-white/70 leading-snug">
                        {truncateText(game.description, 90)}
                    </p>

                    {/* Buttons */}
                    <div className="mt-3 flex items-center justify-between">
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goToDetails();
                            }}
                            className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/15 border border-white/10 text-sm"
                        >
                            Details
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                openExternalLink(game.downloadLink);
                            }}
                            className="text-sm underline inline-flex items-center gap-1 opacity-90 hover:opacity-100"
                        >
                            Visit <FaExternalLinkAlt />
                        </button>
                    </div>
                </div>
            </div>
        </HoverLift>
    );
}
