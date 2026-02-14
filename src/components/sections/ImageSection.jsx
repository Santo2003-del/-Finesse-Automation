import React from 'react';
import { resolveImage } from '../../lib/resolveImage';

const ImageSection = ({ title, image }) => (
    <section className="py-20 text-center container mx-auto px-6 relative">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none" />
        {title && <h2 className="text-3xl font-bold mb-10 text-text-primary text-glow">{title}</h2>}
        {image && (
            <div className="relative rounded-sm overflow-hidden shadow-2xl border border-white/10 group">
                <img src={resolveImage(image)} alt={title} className="w-full h-auto mx-auto transform group-hover:scale-[1.02] transition-transform duration-1000" />
                <div className="absolute inset-0 ring-1 ring-white/10 pointer-events-none" />
            </div>
        )}
    </section>
);

export default ImageSection;
