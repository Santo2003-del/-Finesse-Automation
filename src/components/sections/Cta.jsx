import React from 'react';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

const Cta = ({ title, subtitle, ctaPrimary, ctaSecondary }) => {
    // Map props to support both old (primary, secondary) and new (ctaPrimary, ctaSecondary) formats
    const primary = ctaPrimary || {};
    const secondary = ctaSecondary || {};

    return (
        <section className="py-32 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-bg-dark via-bg to-bg-dark z-0" />
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.05] pointer-events-none z-0" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-900/10 blur-[150px] rounded-full pointer-events-none z-0" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <h2 className="text-4xl lg:text-5xl font-display font-bold mb-8 text-text-primary text-glow">{title}</h2>
                <p className="text-text-secondary mb-12 max-w-2xl mx-auto text-xl leading-relaxed">{subtitle}</p>
                <div className="flex flex-col sm:flex-row justify-center gap-6">
                    {primary.label && (
                        <Button asChild size="lg" className="bg-primary-500 hover:bg-primary-600 text-bg-dark font-bold shadow-[0_0_20px_rgba(201,162,39,0.3)] hover:shadow-[0_0_30px_rgba(201,162,39,0.5)] transition-all border border-primary-400/50 min-w-[180px]">
                            {primary.href?.startsWith('http') ?
                                <a href={primary.href}>{primary.label}</a> :
                                <Link to={primary.href || '#'}>{primary.label}</Link>
                            }
                        </Button>
                    )}
                    {secondary.label && (
                        <Button asChild variant="outline" size="lg" className="bg-transparent border-white/20 text-text-primary hover:bg-white/5 hover:border-white/40 min-w-[180px]">
                            <Link to={secondary.href || '#'}>{secondary.label}</Link>
                        </Button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Cta;
