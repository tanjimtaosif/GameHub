export default function GlowButton({ children, className = "", ...props }) {
    return (
        <button
            className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15
      border border-white/10 transition-colors ${className}`}
            {...props}
        >
            <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#8b5cf6]/10 via-[#22d3ee]/10 to-[#84cc16]/10 blur-md -z-10" />
            {children}
        </button>
    );
}
