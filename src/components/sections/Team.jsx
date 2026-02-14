import React from 'react';
import { resolveImage } from '../../lib/resolveImage';

const Team = ({ title, members, image }) => {
    return (
        <section className="py-24 bg-bg border-t border-white/5">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl lg:text-4xl font-display font-bold mb-16 text-text-primary text-glow">{title}</h2>
                <div className="flex flex-wrap justify-center gap-12 mb-16">
                    {members.map((member, idx) => (
                        <div key={idx} className="flex flex-col items-center group">
                            <div className="w-40 h-40 bg-surface rounded-full mb-6 overflow-hidden border-2 border-primary-500/30 ring-4 ring-white/5 group-hover:ring-primary-500/20 transition-all duration-500 flex items-center justify-center">
                                {/* Placeholder avatar if no explicit image per member */}
                                <span className="text-4xl font-bold text-primary-500 group-hover:scale-110 transition-transform">
                                    {member.name.charAt(0)}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary-400 transition-colors">{member.name}</h3>
                            <p className="text-primary-500 font-medium tracking-wide uppercase text-sm mb-2">{member.role}</p>
                            <p className="text-text-muted text-xs">{member.qualification}</p>
                        </div>
                    ))}
                </div>
                {image && (
                    <div className="max-w-5xl mx-auto rounded-sm overflow-hidden shadow-2xl border border-white/10 relative group">
                        <img src={resolveImage(image)} alt="Team" className="w-full h-auto opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-transparent pointer-events-none" />
                    </div>
                )}
            </div>
        </section>
    );
};

export default Team;
