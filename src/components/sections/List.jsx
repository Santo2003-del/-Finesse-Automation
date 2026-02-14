import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const List = ({ title, items }) => {
    return (
        <section className="py-24 bg-bg relative">
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl lg:text-4xl font-display font-bold mb-12 text-center text-text-primary">{title}</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {items.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-4 p-6 glass-card rounded-sm border-l-2 border-primary-500/30 hover:border-primary-500 transition-colors group">
                                <CheckCircle2 className="text-primary-500 shrink-0 mt-1 shadow-[0_0_10px_rgba(201,162,39,0.3)] group-hover:scale-110 transition-transform" size={24} />
                                <span className="text-text-secondary font-medium leading-relaxed group-hover:text-text-primary transition-colors">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default List;
