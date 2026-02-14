import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';
import { resolveImage } from '../../lib/resolveImage';
import { motion, AnimatePresence } from 'framer-motion';
import mediaMap from '../../content/mediaMap.json';

const Hero = ({ title, subtitle, ctaPrimary, ctaSecondary, badge }) => {
    const [current, setCurrent] = useState(0);
    // Use images from mediaMap
    const slides = mediaMap.hero || [];

    useEffect(() => {
        if (slides.length <= 1) return;
        const timer = setInterval(() => {
            setCurrent(prev => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [slides]);

    return (
        <section className="relative h-screen w-full flex items-center overflow-hidden bg-bg-dark text-white">
            {/* Background Slider */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="absolute inset-0 w-full h-full"
                    >
                        <img
                            src={resolveImage(slides[current], { category: 'hero' })}
                            alt="Hero Background"
                            className="w-full h-full object-cover"
                        />
                        {/* Premium Overlays for Readability */}
                        <div className="absolute inset-0 bg-black/40" /> {/* General Dim */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" /> {/* Left-side strong fade for text */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" /> {/* Bottom/Top fades */}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Content Container - Centered Vertically, aligned Left */}
            <div className="container mx-auto px-6 lg:px-12 relative z-10 grid lg:grid-cols-12 gap-12 h-full items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                    className="lg:col-span-8 max-w-4xl pt-20"
                >
                    {badge && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="inline-flex items-center gap-3 px-4 py-1.5 mb-8 text-sm font-bold tracking-[0.2em] text-primary-400 uppercase border border-primary-500/50 rounded-full bg-black/50 backdrop-blur-md shadow-[0_0_20px_rgba(201,162,39,0.3)]"
                        >
                            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse shadow-[0_0_10px_#C9A227]" />
                            {badge}
                        </motion.div>
                    )}

                    <h1 className="text-6xl lg:text-8xl font-display font-bold leading-[1.05] mb-8 text-white drop-shadow-2xl tracking-tight">
                        {title}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 1.2, duration: 1, ease: "circOut" }}
                            className="h-2 w-48 mt-8 bg-gradient-to-r from-primary-500 to-primary-300 rounded-full shadow-[0_0_30px_rgba(201,162,39,0.6)] origin-left"
                        />
                    </h1>

                    <p className="text-xl lg:text-2xl text-gray-200 mb-12 leading-relaxed font-light max-w-2xl border-l-4 border-primary-500/50 pl-8 drop-shadow-md">
                        {subtitle}
                    </p>

                    <div className="flex flex-wrap gap-6">
                        {ctaPrimary && (
                            <Button asChild size="lg" className="bg-primary-500 hover:bg-primary-400 text-black font-bold px-10 py-8 text-lg rounded-sm shadow-[0_0_30px_rgba(201,162,39,0.4)] hover:shadow-[0_0_50px_rgba(201,162,39,0.7)] hover:scale-105 transition-all duration-300 border-2 border-primary-400">
                                <Link to={ctaPrimary.href}>
                                    {ctaPrimary.label}
                                </Link>
                            </Button>
                        )}
                        {ctaSecondary && (
                            <Button asChild variant="outline" size="lg" className="bg-white/5 border-2 border-white/30 text-white hover:bg-white/10 hover:border-primary-400 hover:text-primary-400 px-10 py-8 text-lg rounded-sm backdrop-blur-md transition-all duration-300">
                                <Link to={ctaSecondary.href}>{ctaSecondary.label}</Link>
                            </Button>
                        )}
                    </div>
                </motion.div>

                {/* Right Side - Optional Decorative/Slider Indicators */}
                <div className="hidden lg:flex lg:col-span-4 flex-col justify-end h-full pb-20 items-end">
                    {/* Slide Indicators */}
                    <div className="flex flex-col gap-4 items-end">
                        {slides.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrent(idx)}
                                className={`group flex items-center gap-4 transition-all duration-300 ${current === idx ? 'opacity-100' : 'opacity-40 hover:opacity-80'}`}
                            >
                                <span className={`text-sm font-bold tracking-widest ${current === idx ? 'text-primary-400' : 'text-white'}`}>0{idx + 1}</span>
                                <div className={`h-[2px] transition-all duration-500 ${current === idx ? 'w-16 bg-primary-500 shadow-[0_0_10px_rgba(201,162,39,0.8)]' : 'w-8 bg-white'}`} />
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
            >
                <span className="text-xs uppercase tracking-[0.3em] text-white/50">Scroll</span>
                <div className="w-[1px] h-16 bg-gradient-to-b from-primary-500 to-transparent"></div>
            </motion.div>
        </section>
    );
};

export default Hero;
