import React from 'react';
import { resolveAsset } from '../../lib/resolveAsset';
import { motion } from 'framer-motion';

const LogosGrid = ({ title }) => {
    const dummyLogos = [
        "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/2560px-Amazon_logo.svg.png",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/2560px-Google_2015_logo.svg.png",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/2560px-IBM_logo.svg.png",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2560px-Microsoft_logo.svg.png",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Stripe_Logo%2C_revised_2016.svg/2560px-Stripe_Logo%2C_revised_2016.svg.png",
        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/2048px-Spotify_logo_without_text.svg.png"
    ];

    // Duplicate images for infinite seamless loop
    const marqueeImages = [...dummyLogos, ...dummyLogos, ...dummyLogos, ...dummyLogos];

    return (
        <section className="py-20 bg-bg-dark border-t border-white/5 overflow-hidden relative">
            <div className="container mx-auto px-6 mb-12 text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse shadow-[0_0_10px_#C9A227]"></span>
                    <h2 className="text-xs font-bold text-primary-400 uppercase tracking-[0.2em]">{title || "Trusted Partners"}</h2>
                </div>
            </div>

            <div className="relative flex w-full overflow-hidden mask-gradient-x bg-black/20 py-8">
                {/* Left Fade */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg-dark to-transparent z-10 pointer-events-none" />

                <motion.div
                    className="flex gap-24 items-center whitespace-nowrap"
                    animate={{ x: [0, -1920] }} // Adjusted for typical 1080p width logic approx
                    transition={{
                        repeat: Infinity,
                        duration: 40,
                        ease: "linear",
                    }}
                >
                    {marqueeImages.map((img, idx) => (
                        <div key={idx} className="flex-shrink-0 w-40 h-20 flex items-center justify-center opacity-50 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0 group">
                            <img
                                src={img}
                                alt="Client Logo"
                                className="max-w-full max-h-full object-contain brightness-0 invert group-hover:invert-0 transition-all duration-300 drop-shadow-lg"
                            />
                        </div>
                    ))}
                </motion.div>

                {/* Right Fade */}
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg-dark to-transparent z-10 pointer-events-none" />
            </div>
        </section>
    );
};

export default LogosGrid;
