import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../ui/Button';
import contentMap from '../../content/contentMap.json';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { resolveImage } from '../../lib/resolveImage';

const Navbar = () => {
    const location = useLocation();
    const navItems = contentMap.navigation.public;
    const { brand } = contentMap;
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 z-50 w-full transition-all duration-500 ${scrolled ? 'bg-[#0F1110]/80 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.1)] border-b border-white/10' : 'bg-transparent border-b border-white/5 backdrop-blur-[2px]'}`}>
            <div className="container flex h-20 items-center justify-between px-6 mx-auto">
                <Link to="/" className="flex items-center gap-3 group">
                    {/* <img src={resolveImage(brand.logo)} alt="Logo" className="h-10 w-auto brightness-0 invert opacity-90 group-hover:opacity-100 transition-opacity" /> */}
                    <div className="flex items-center gap-2">
                        <div className="h-10 w-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
                            <span className="text-bg-dark font-bold text-xl">F</span>
                        </div>
                        <span className="tracking-tight text-xl font-display font-bold text-text-primary group-hover:text-primary-400 transition-colors">Finesse Automation</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex gap-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`relative px-4 py-2 text-sm font-medium transition-colors hover:text-primary-400 ${location.pathname === item.path ? 'text-primary-500' : 'text-text-secondary'}`}
                        >
                            {item.label}
                            {location.pathname === item.path && (
                                <motion.div
                                    layoutId="navbar-indicator"
                                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 shadow-[0_0_10px_rgba(201,162,39,0.5)]"
                                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                />
                            )}
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-6">
                    <Link to="/dashboard/login" className="text-xs font-medium text-text-muted hover:text-primary-400 transition-colors uppercase tracking-widest">Login</Link>
                    <Button asChild size="sm" className="bg-primary-500 hover:bg-primary-600 text-bg-dark font-bold shadow-[0_0_15px_rgba(201,162,39,0.2)] hover:shadow-[0_0_25px_rgba(201,162,39,0.4)] transition-all border border-primary-400/50">
                        <Link to="/contact#quote">Request Quote</Link>
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 text-text-primary hover:text-primary-400 transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-white/10 bg-bg-dark/95 backdrop-blur-xl overflow-hidden"
                    >
                        <div className="flex flex-col p-6 space-y-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`text-lg font-medium py-3 px-4 rounded-sm border-l-2 transition-all ${location.pathname === item.path ? 'border-primary-500 bg-white/5 text-primary-400' : 'border-transparent text-text-secondary hover:text-text-primary hover:bg-white/5'}`}
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <div className="pt-6 flex flex-col gap-4 px-4 border-t border-white/10">
                                <Button asChild className="w-full bg-primary-500 hover:bg-primary-600 text-bg-dark font-bold">
                                    <Link to="/contact#quote">Request Quote</Link>
                                </Button>
                                <Link to="/dashboard/login" className="text-center text-sm text-text-muted hover:text-primary-400 py-2 uppercase tracking-widest">Admin Login</Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
