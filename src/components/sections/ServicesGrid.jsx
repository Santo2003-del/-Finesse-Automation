import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layers, Settings, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { resolveImage } from '../../lib/resolveImage';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

const iconMap = {
    cpu: Cpu,
    layers: Layers,
    settings: Settings,
    sparkles: Sparkles,
};

const ServicesGrid = ({ title, items }) => {
    const [activeTab, setActiveTab] = useState(0);

    return (
        <section className="py-32 bg-bg relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-900/5 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20 transition-opacity duration-1000">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl lg:text-6xl font-display font-bold mb-6 text-text-primary"
                    >
                        {title}
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="h-1.5 w-24 bg-primary-500 mx-auto rounded-full shadow-[0_0_15px_rgba(201,162,39,0.5)] origin-center"
                    />
                </div>

                <div className="grid lg:grid-cols-12 gap-12 items-start">
                    {/* Left: Tabs List */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                        {items.map((item, idx) => {
                            const Icon = item.icon ? iconMap[item.icon] : CheckCircle2;
                            const isActive = activeTab === idx;
                            return (
                                <button
                                    key={idx}
                                    onClick={() => setActiveTab(idx)}
                                    className={`group flex items-center gap-6 p-6 text-left transition-all duration-300 rounded-sm border-l-4 relative overflow-hidden ${isActive ? 'bg-surface/50 border-primary-500 shadow-lg backdrop-blur-sm' : 'bg-transparent border-white/5 hover:bg-white/5 hover:border-white/20'}`}
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-r from-primary-500/5 to-transparent transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />

                                    <div className={`p-3 rounded-full transition-all duration-300 relative z-10 ${isActive ? 'bg-primary-500 text-bg-dark shadow-[0_0_15px_rgba(201,162,39,0.6)] scale-110' : 'bg-white/5 text-text-secondary group-hover:text-primary-400 group-hover:bg-white/10'}`}>
                                        <Icon size={24} strokeWidth={1.5} />
                                    </div>
                                    <div className="relative z-10">
                                        <h3 className={`text-xl font-bold transition-colors ${isActive ? 'text-text-primary' : 'text-text-secondary group-hover:text-text-primary'}`}>
                                            {item.title}
                                        </h3>
                                    </div>
                                    {isActive && (
                                        <motion.div layoutId="arrow" className="ml-auto text-primary-500 relative z-10">
                                            <ArrowRight size={20} />
                                        </motion.div>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {/* Right: Active Content Preview */}
                    <div className="lg:col-span-7 relative min-h-[500px]">
                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20, scale: 0.98 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: -20, scale: 0.98 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                className="relative h-full"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent rounded-sm transform rotate-1 scale-[1.02] blur-xl -z-10 opacity-60" />

                                <div className="relative h-full bg-surface border border-white/10 rounded-sm overflow-hidden flex flex-col shadow-2xl hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] transition-shadow duration-500">
                                    {/* Image Area */}
                                    <div className="relative h-[300px] overflow-hidden group">
                                        <div className="absolute inset-0 z-10 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                                        <img
                                            src={resolveImage(items[activeTab].image, { category: 'services', index: activeTab })}
                                            alt={items[activeTab].title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-90 z-20" />

                                        {/* Icon Badge Overlay */}
                                        <div className="absolute top-6 right-6 p-4 bg-bg-dark/80 backdrop-blur-md border border-white/10 rounded-full text-primary-500 shadow-xl z-30 group-hover:scale-110 transition-transform duration-300">
                                            {React.createElement(items[activeTab].icon ? iconMap[items[activeTab].icon] : CheckCircle2, { size: 32 })}
                                        </div>
                                    </div>

                                    {/* Content Area */}
                                    <div className="p-10 flex flex-col flex-grow relative z-20">
                                        <h3 className="text-3xl font-display font-bold text-text-primary mb-6">
                                            {items[activeTab].title}
                                        </h3>
                                        <p className="text-lg text-text-secondary leading-relaxed mb-8">
                                            {items[activeTab].desc || "Finesse Automations provides cutting-edge solutions tailored to your industry needs. Our expert team ensures precision, efficiency, and scalability in every project."}
                                        </p>
                                        <div className="mt-auto">
                                            <Button asChild variant="outline" className="border-primary-500/30 text-primary-400 hover:bg-primary-500 hover:text-bg-dark group px-8 py-6 text-lg">
                                                <Link to="/services">
                                                    Explore Service <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                                </Link>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesGrid;
