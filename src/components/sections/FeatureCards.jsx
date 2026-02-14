import React from 'react';
import { Cpu, Layers, Settings, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
    cpu: Cpu,
    layers: Layers,
    settings: Settings,
    sparkles: Sparkles,
    check: CheckCircle2
};

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemAnim = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
};

const FeatureCards = ({ title, items }) => {
    return (
        <section className="py-24 bg-bg relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-900/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-3xl lg:text-5xl font-display font-bold text-text-primary mb-6">{title}</h2>
                    <div className="h-1 w-24 bg-primary-500 mx-auto rounded-full" />
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {items && items.map((item, index) => {
                        const Icon = iconMap[item.icon] || Settings;
                        return (
                            <motion.div key={index} variants={itemAnim}>
                                <div className="group h-full glass-card p-8 rounded-sm hover:-translate-y-2 transition-all duration-500 border-t-4 border-transparent hover:border-primary-500">
                                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-8 text-primary-400 group-hover:scale-110 group-hover:bg-primary-500/20 group-hover:text-primary-300 transition-all duration-500 shadow-[0_0_15px_rgba(201,162,39,0.1)]">
                                        <Icon size={32} strokeWidth={1.5} />
                                    </div>
                                    <h3 className="text-xl font-bold mb-4 text-text-primary group-hover:text-primary-400 transition-colors">{item.title}</h3>
                                    <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default FeatureCards;
