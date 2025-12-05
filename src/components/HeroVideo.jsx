import { useState } from "react";

export default function HeroVideo({
    mp4,
    webm,           
    fallback,        
    poster,          
    className = "",  
}) {
    const [ready, setReady] = useState(false);
    const [srcMp4, setSrcMp4] = useState(mp4);

    return (
        <div className="relative">
            {!ready && (
                <div className="absolute inset-0 z-20 flex items-center justify-center">
                    <div className="h-6 w-6 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                </div>
            )}

            <video
                className={className}
                autoPlay
                muted
                loop
                playsInline
                poster={poster || undefined}
                preload="metadata"
                onLoadedData={() => setReady(true)}
                onError={() => {
                    if (fallback && srcMp4 !== fallback) {
                        setSrcMp4(fallback);
                    } else {
                        setReady(true);
                    }
                }}
                key={srcMp4}
            >
                {webm ? <source src={webm} type="video/webm" /> : null}
                <source src={srcMp4} type="video/mp4" />
            </video>
        </div>
    );
}
