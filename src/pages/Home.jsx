import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import GameCard from "../components/GameCard";
import Newsletter from "../components/Newsletter";
import Loader from "../components/Loader";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import slide1 from "../assets/slider/slider1.jpg";
import slide2 from "../assets/slider/slider2.jpg";
import slide3 from "../assets/slider/slider3.jpg";

/* -------------------- Banner Slider ----------------- */
function BannerSlider() {
    const slides = useMemo(
        () => [
            {
                id: "1",
                img: slide1,
                title: "Jump into Battle!",
                subtitle: "Experience action-packed adventures with top-rated shooters.",
            },
            {
                id: "2",
                img: slide2,
                title: "Join the Arena",
                subtitle: "Compete with millions worldwide and test your skills.",
            },
            {
                id: "3",
                img: slide3,
                title: "Explore Beautiful Worlds",
                subtitle: "Discover breathtaking landscapes and story-driven adventures.",
            },
        ],
        []
    );

    const [index, setIndex] = useState(0);
    const [dir, setDir] = useState(1);
    const [isHovering, setIsHovering] = useState(false);

    const next = () => {
        setDir(1);
        setIndex((i) => (i + 1) % slides.length);
    };
    const prev = () => {
        setDir(-1);
        setIndex((i) => (i - 1 + slides.length) % slides.length);
    };

    useEffect(() => {
        if (isHovering) return;
        const t = setInterval(next, 5000);
        return () => clearInterval(t);
    }, [index, isHovering]);

    return (
        <section
            className="relative overflow-hidden rounded-2xl border border-white/10 mt-2 md:mt-4"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            aria-label="Featured games slider"
        >
            <div className="absolute -inset-1 opacity-30 bg-gradient-to-r from-[#8b5cf6] via-[#22d3ee] to-[#84cc16] bg-[length:200%_200%] animate-gradientX" />
            <div className="relative z-10 h-[420px] md:h-[550px] lg:h-[620px]">
                <AnimatePresence initial={false} mode="popLayout" custom={dir}>
                    <motion.div
                        key={slides[index].id}
                        custom={dir}
                        initial={{ opacity: 0, x: dir > 0 ? 80 : -80 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: dir > 0 ? -80 : 80 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="absolute inset-0"
                    >
                        <img
                            src={slides[index].img}
                            alt={slides[index].title}
                            className="w-full h-full object-cover"
                            loading="eager"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent" />
                        <div className="absolute bottom-8 left-8 right-8">
                            <h2 className="text-2xl md:text-4xl font-semibold drop-shadow">
                                {slides[index].title}
                            </h2>
                            <p className="mt-2 text-white/80 max-w-2xl">
                                {slides[index].subtitle}
                            </p>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Controls */}
                <div className="absolute inset-0 flex items-center justify-between px-3">
                    <button
                        aria-label="Previous slide"
                        onClick={prev}
                        className="p-2 rounded-full bg-black/40 hover:bg-black/60 border border-white/10"
                    >
                        <FaChevronLeft />
                    </button>
                    <button
                        aria-label="Next slide"
                        onClick={next}
                        className="p-2 rounded-full bg-black/40 hover:bg-black/60 border border-white/10"
                    >
                        <FaChevronRight />
                    </button>
                </div>

                {/* Dots */}
                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
                    {slides.map((s, i) => (
                        <button
                            key={s.id}
                            aria-label={`Go to slide ${i + 1}`}
                            onClick={() => {
                                setDir(i > index ? 1 : -1);
                                setIndex(i);
                            }}
                            className={`w-2.5 h-2.5 rounded-full border border-white/40 transition-all ${i === index ? "bg-white w-6" : "bg-white/30"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

/* --------------- Home Page ---------------------- */
export default function Home() {
    const [games, setGames] = useState(null);

    useEffect(() => {
        fetch("/games.json")
            .then((r) => r.json())
            .then(setGames)
            .catch(() => setGames([]));
    }, []);

    const popular = useMemo(() => {
        if (!games) return [];
        return [...games]
            .sort((a, b) => Number(b.ratings) - Number(a.ratings))
            .slice(0, 6);
    }, [games]);

    return (
        <>
            {/* Banner Slider */}
            <BannerSlider />

            {/* Popular Games */}
            <section id="popular" className="mt-10">
                <h3 className="text-2xl font-semibold mb-4">Popular Games</h3>

                {!games ? (
                    <Loader />
                ) : popular.length === 0 ? (
                    <div className="p-6 rounded-xl border border-white/10 bg-white/5">
                        No games found. Please add data in <code>/public/games.json</code>.
                    </div>
                ) : (
                    <motion.div
                        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: {},
                            visible: {
                                transition: { staggerChildren: 0.1 },
                            },
                        }}
                    >
                        {popular.map((g) => (
                            <motion.div
                                key={g.id}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: {
                                        opacity: 1,
                                        y: 0,
                                        transition: { duration: 0.4, ease: "easeOut" },
                                    },
                                }}
                            >
                                <GameCard game={g} origin="home" />
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </section>

            {/* Newsletter */}
            <Newsletter />
        </>
    );
}
