import React from 'react';
import { FileText, Download } from 'lucide-react';
import { Button } from '../ui/Button';

const Downloads = ({ title, items }) => {
    return (
        <section className="py-24 bg-bg relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:32px_32px] pointer-events-none" />
            <div className="container mx-auto px-6 relative z-10">
                <h2 className="text-4xl font-display font-bold text-center mb-16 text-text-primary">
                    {title} <span className="text-primary-500">.</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {items && items.map((item, index) => (
                        <div key={index} className="group relative flex items-center p-8 rounded-sm bg-surface/50 border border-white/5 hover:border-primary-500/30 transition-all duration-300 backdrop-blur-sm">
                            <div className="mr-6 p-4 rounded-full bg-bg-dark border border-white/10 text-primary-500 group-hover:text-primary-400 group-hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(201,162,39,0.1)]">
                                <FileText size={32} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-xl text-text-primary mb-2 group-hover:text-primary-400 transition-colors">{item.label}</h3>
                                {item.note && <p className="text-sm text-text-muted">{item.note}</p>}
                            </div>
                            <div className="ml-4">
                                <Button variant="outline" size="sm" asChild className="border-primary-500/50 text-primary-500 hover:bg-primary-500 hover:text-bg-dark transition-all">
                                    <a href={`/extracted/${item.fileName}`} download target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                        <Download size={16} />
                                        <span className="hidden sm:inline">Download</span>
                                    </a>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Downloads;
