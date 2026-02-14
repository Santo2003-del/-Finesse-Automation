import React from 'react';

const Stats = ({ title, items }) => {
    return (
        <section className="py-32 bg-bg-dark relative overflow-hidden border-t border-white/5">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#C9A227 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Market Impact</h2>
                    <div className="h-1 w-24 bg-primary-500 mx-auto rounded-full shadow-[0_0_20px_rgba(201,162,39,0.5)]"></div>
                </div>

                <div className="grid md:grid-cols-3 gap-12 lg:gap-20 text-center max-w-6xl mx-auto">
                    {items.map((item, idx) => (
                        <div key={idx} className="relative group">
                            <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
                            <div className="relative p-6 transition-transform duration-500 hover:-translate-y-2">
                                <div className="text-5xl lg:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-primary-300 to-primary-600 mb-6 drop-shadow-sm tracking-tight">
                                    {item.value}
                                </div>
                                <div className="text-sm font-bold tracking-[0.2em] text-text-muted uppercase border-t border-white/10 pt-6 group-hover:text-primary-400 transition-colors">
                                    {item.label}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
