import React from 'react';
import { resolveAsset } from '../../lib/resolveAsset';

const Gallery = ({ title, images }) => (
    <section className="py-24 bg-bg-light border-y border-white/5">
        <div className="container mx-auto px-6">
            <h2 className="text-3xl lg:text-4xl font-display font-bold mb-12 text-center text-text-primary">{title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {images && images.map((img, i) => (
                    <div key={i} className="rounded-sm overflow-hidden shadow-lg border border-white/10 relative group h-48 sm:h-64">
                        <div className="absolute inset-0 bg-primary-900/10 group-hover:bg-transparent transition-colors z-10" />
                        <img
                            src={resolveAsset(img)}
                            alt={`Gallery ${i}`}
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default Gallery;
