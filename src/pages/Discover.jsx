import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import GameCard from "../components/GameCard";
import Loader from "../components/Loader";
import { debounce } from "../utils/helpers";
import HeroVideo from "../components/HeroVideo";

export default function Discover() {
    const [games, setGames] = useState(null);
    const [filter, setFilter] = useState("All");
    const [query, setQuery] = useState("");
    const debouncedQuery = useRef("");

    // ---- Asset URLs ----
    const heroMp4 = `${import.meta.env.BASE_URL}videos/Discover-hero.mp4`;
    const heroWebm = undefined; 
    const heroFallback = heroMp4; 
    const heroPoster = undefined; 

    // Load game data
    useEffect(() => {
        fetch(`${import.meta.env.BASE_URL}games.json`)
            .then((r) => r.json())
            .then(setGames)
            .catch(() => setGames([]));
    }, []);

    // Build categories
    const categories = useMemo(() => {
        const set = new Set(["All"]);
        (games || []).forEach((g) => set.add(g.category));
        return Array.from(set);
    }, [games]);

    // Debounced search
    const handleSearch = useMemo(
        () =>
            debounce((value) => {
                debouncedQuery.current = value.trim().toLowerCase();
                setQuery(value);
            }, 350),
        []
    );

    // Filter list
    const filtered = useMemo(() => {
        if (!games) return [];
        const base = filter === "All" ? games : games.filter((g) => g.category === filter);
        const q = debouncedQuery.current;
        if (!q) return base;
        return base.filter((g) => {
            const hay = `${g.title} ${g.category} ${g.description}`.toLowerCase();
            return hay.includes(q);
        });
    }, [games, filter, query]);

    const showCount = Array.isArray(filtered) ? filtered.length : 0;

    const clearSearch = () => {
        debouncedQuery.current = "";
        setQuery("");
    };

    return (
        <>
            {/* Page <title> */}
            <title>Discover Games | Gamehub</title>

            {/* Hero section */}
            <section className="relative overflow-hidden rounded-2xl border border-white/10">
                {/* gradient overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                <HeroVideo
                    mp4={heroMp4}
                    webm={heroWebm}
                    fallback={heroFallback}
                    poster={heroPoster}
                    className="w-full h-[220px] sm:h-[300px] lg:h-[450px] object-cover"
                />

                <div className="absolute z-20 bottom-6 left-6 right-6">
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">Discover Library</h2>
                    <p className="text-white/85 text-sm sm:text-base">Filter and search all games.</p>
                </div>
            </section>

            {/* Search + Filters */}
            <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center">
                <div className="flex-1 relative">
                    <label htmlFor="search" className="sr-only">Search games</label>
                    <input
                        id="search"
                        value={query}
                        onChange={(e) => handleSearch(e.target.value)}
                        className="w-full px-3 py-2 pr-20 rounded-lg bg-black/40 border border-white/10 placeholder-white/60 focus:outline-none focus:border-cyan-400"
                        placeholder="Search by title, category, or description…"
                    />
                    {query && (
                        <button
                            onClick={clearSearch}
                            className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 rounded-md text-sm bg-white/10 hover:bg-white/15 border border-white/10"
                            aria-label="Clear search"
                        >
                            Clear
                        </button>
                    )}
                </div>

                <div className="flex flex-wrap gap-2">
                    {categories.map((c) => (
                        <motion.button
                            whileTap={{ scale: 0.98 }}
                            whileHover={{ y: -2 }}
                            key={c}
                            onClick={() => setFilter(c)}
                            className={`px-3 py-1.5 rounded-full text-sm border ${filter === c ? "bg-white text-black border-white" : "bg-white/10 border-white/10 hover:bg-white/15"
                                }`}
                            aria-pressed={filter === c}
                        >
                            {c}
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Results count */}
            <div className="mt-3 text-sm text-white/70">
                {games ? (
                    <span>
                        Showing <span className="text-white">{showCount}</span> {showCount === 1 ? "result" : "results"}
                        {filter !== "All" && <> in <span className="text-white">{filter}</span></>}
                        {debouncedQuery.current && <> for "<span className="text-white">{debouncedQuery.current}</span>"</>}
                    </span>
                ) : (
                    <Loader />
                )}
            </div>

            {/* Grid */}
            <section className="mt-6">
                {!games ? (
                    <Loader />
                ) : filtered.length === 0 ? (
                    <div className="p-6 rounded-xl border border-white/10 bg-white/5 text-center">
                        No games match your search.
                    </div>
                ) : (
                    <motion.div
                        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch"
                        initial="hidden"
                        animate="visible"
                        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
                    >
                        {filtered.map((g) => (
                            <motion.div
                                key={g.id}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
                                }}
                                whileHover={{ scale: 1.02, y: -3 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                className="h-full"
                            >
                                <GameCard game={g} origin="discover" />
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </section>
        </>
    );
}
