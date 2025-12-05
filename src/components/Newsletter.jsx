import SectionFade from "./motion/SectionFade";
import GlowButton from "./ui/GlowButton";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    setEmail("");
  };

  return (
    <SectionFade>
      <section
        className="
          mt-10 px-4
        "
        aria-labelledby="newsletter-title"
      >
        <div
          className="
            mx-auto max-w-3xl
            p-6 md:p-7
            rounded-2xl border border-white/10 bg-white/5
            relative overflow-hidden
          "
        >
          {/* Soft decorative glow */}
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-[#8b5cf6]/20 blur-2xl rounded-full" />

          <h3 id="newsletter-title" className="text-xl md:text-2xl font-semibold">
            Join our newsletter
          </h3>
          <p className="opacity-80 text-sm md:text-base mt-1">
            No spam. Just the best new indie drops.
          </p>

          <form
            onSubmit={onSubmit}
            className="
              mt-4
              flex flex-col sm:flex-row
              gap-2.5 sm:gap-3
            "
          >
            <label htmlFor="nl-email" className="sr-only">
              Email address
            </label>
            <input
              id="nl-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="
                w-full
                px-3 py-2.5
                rounded-lg
                bg-black/40 border border-white/10
                placeholder-white/60
                focus:outline-none focus:ring-2 focus:ring-[#22d3ee]/50
              "
            />

            <GlowButton className="w-full sm:w-auto justify-center">
              Subscribe
            </GlowButton>
          </form>

          <p className="mt-2 text-xs text-white/60">
            By subscribing you agree to receive updates from Gamehub.
          </p>
        </div>
      </section>
    </SectionFade>
  );
}
