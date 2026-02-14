import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { resolveImage } from '../../lib/resolveImage';

const ProblemSolution = ({ title, problems, details, image }) => {
    return (
        <section className="py-24 bg-bg-light border-y border-white/5">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl lg:text-4xl font-display font-bold mb-16 text-center text-text-primary">{title}</h2>

                {image && (
                    <div className="mb-16 rounded-sm overflow-hidden shadow-2xl max-h-[400px] border border-white/10 relative group max-w-5xl mx-auto">
                        <img src={resolveImage(image)} alt="Problem Solution Context" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-bg-light via-transparent to-transparent"></div>
                    </div>
                )}

                <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    <div className="space-y-8">
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                            <div className="p-2 rounded-full bg-red-500/10 text-red-500">
                                <AlertTriangle size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-text-primary">Challenges</h3>
                        </div>
                        {problems.map((prob, i) => (
                            <div key={i} className="p-6 bg-surface border border-white/5 border-l-4 border-l-red-500/50 rounded-sm hover:border-l-red-500 transition-all duration-300">
                                <p className="font-medium text-text-secondary leading-relaxed">{prob}</p>
                            </div>
                        ))}
                    </div>
                    <div className="space-y-8">
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
                            <div className="p-2 rounded-full bg-primary-500/10 text-primary-500">
                                <CheckCircle2 size={24} />
                            </div>
                            <h3 className="text-2xl font-bold text-text-primary">Solutions</h3>
                        </div>
                        {details.map((det, i) => (
                            <div key={i} className="p-6 bg-surface border border-white/5 border-l-4 border-l-primary-500/50 rounded-sm hover:border-l-primary-500 transition-all duration-300">
                                <p className="font-medium text-text-secondary leading-relaxed">{det}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProblemSolution;
