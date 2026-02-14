import React from 'react';
import { Link } from 'react-router-dom';
import contentMap from '../../content/contentMap.json';
import { resolveImage } from '../../lib/resolveImage';

const Footer = () => {
    const { brand } = contentMap;

    return (
        <footer className="bg-bg-dark text-text-secondary py-16 border-t border-white/5 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary-900/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12 relative z-10">
                <div className="col-span-1 md:col-span-2 space-y-6">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-md flex items-center justify-center shadow-md shadow-amber-500/20">
                            <span className="text-bg-dark font-bold text-lg">F</span>
                        </div>
                        <h3 className="text-text-primary text-2xl font-display font-bold">Finesse Automation</h3>
                    </Link>
                    <p className="text-sm max-w-sm leading-relaxed text-text-muted">{brand.tagline}</p>
                    <div className="text-sm space-y-1">
                        {brand.contact.addressLines.map((line, i) => <span key={i} className="block">{line}</span>)}
                    </div>
                </div>

                <div>
                    <h4 className="text-text-primary font-bold mb-6 text-sm uppercase tracking-widest border-b border-primary-500/30 pb-2 inline-block">Contact</h4>
                    <ul className="space-y-4 text-sm">
                        <li className="flex items-center gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                            <a href={`mailto:${brand.contact.email}`} className="hover:text-primary-400 transition-colors">{brand.contact.email}</a>
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-500"></span>
                            <a href={`tel:${brand.contact.phone}`} className="hover:text-primary-400 transition-colors">{brand.contact.phone}</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-text-primary font-bold mb-6 text-sm uppercase tracking-widest border-b border-primary-500/30 pb-2 inline-block">Quick Links</h4>
                    <ul className="space-y-3 text-sm">
                        <li><Link to="/about" className="hover:text-primary-400 transition-colors">About Us</Link></li>
                        <li><Link to="/projects" className="hover:text-primary-400 transition-colors">Projects</Link></li>
                        <li><Link to="/services" className="hover:text-primary-400 transition-colors">Services</Link></li>
                        <li><Link to="/contact" className="hover:text-primary-400 transition-colors">Contact</Link></li>
                        <li><Link to="/dashboard/login" className="text-text-muted hover:text-text-secondary text-xs mt-4 block">Admin Access</Link></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-white/5 mt-16 pt-8 text-center text-xs text-text-muted">
                <p>&copy; {new Date().getFullYear()} {brand.companyName}. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
