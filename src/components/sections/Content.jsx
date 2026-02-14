import React from 'react';
import { resolveAsset } from '../../lib/resolveAsset';
import { motion } from 'framer-motion';

const Content = ({ title, body, image }) => {
    return (
        <section className="py-24 bg-bg-dark border-t border-white/5 overflow-hidden">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 mb-4">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                        <span className="text-xs font-bold text-primary-400 uppercase tracking-widest">About Us</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white leading-tight">
                        {title}
                    </h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-primary-500 to-transparent rounded-full"></div>
                    <p className="text-lg text-text-secondary leading-relaxed whitespace-pre-line border-l-2 border-white/10 pl-6">
                        {body}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative group"
                >
                    <div className="absolute inset-0 bg-primary-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group-hover:border-primary-500/30 transition-colors duration-500">
                        <img
                            src={resolveAsset(image)}
                            alt={title}
                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent opacity-60"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Content;
