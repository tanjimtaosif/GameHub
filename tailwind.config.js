export default {
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            colors: {
                ink: "#0b0b0f",
                mist: "#f7f7f7",
                neon: "#8b5cf6",
                cyber: "#22d3ee", 
                acid: "#84cc16"  
            },
            boxShadow: {
                glow: "0 0 20px rgba(139, 92, 246, 0.35)",
                glowCyan: "0 0 20px rgba(34, 211, 238, 0.35)",
                insetSoft: "inset 0 1px 0 rgba(255,255,255,0.05)"
            },
            backgroundImage: {
                'radial-fade': "radial-gradient(1200px 600px at 50% -10%, rgba(139,92,246,.22), transparent 60%)",
                'mesh': "radial-gradient(1200px 600px at 10% -10%, rgba(34,211,238,.15), transparent 40%), radial-gradient(1000px 500px at 90% 0%, rgba(132,204,22,.12), transparent 40%)"
            },
            keyframes: {
                floaty: { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-6px)' } },
                gradientX: { '0%': { backgroundPosition: '0% 50%' }, '100%': { backgroundPosition: '100% 50%' } },
                shimmer: { '0%': { transform: 'translateX(-100%)' }, '100%': { transform: 'translateX(100%)' } }
            },
            animation: {
                floaty: 'floaty 6s ease-in-out infinite',
                gradientX: 'gradientX 12s linear infinite',
                shimmer: 'shimmer 1.8s linear infinite'
            }
        },
    },
    plugins: [],
};
