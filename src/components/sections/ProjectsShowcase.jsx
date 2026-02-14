import { resolveImage } from '../../lib/resolveImage';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

const ProjectsShowcase = ({ title, items }) => {
    return (
        <section className="py-32 bg-bg-light relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl lg:text-6xl font-display font-bold mb-6 text-text-primary">
                        {title}
                    </h2>
                    <div className="h-1.5 w-24 bg-primary-500 mx-auto rounded-full shadow-[0_0_15px_rgba(201,162,39,0.5)]" />
                </motion.div>

                <div className="space-y-40">
                    {items.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className={`grid md:grid-cols-2 gap-16 lg:gap-24 items-center ${idx % 2 === 1 ? 'md:grid-flow-dense' : ''}`}
                        >
                            <div className={idx % 2 === 1 ? 'md:col-start-2' : ''}>
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="inline-flex items-center gap-3 px-3 py-1 mb-8 border border-primary-500/30 rounded-full bg-primary-900/10 backdrop-blur-sm hover:bg-primary-900/20 transition-colors"
                                >
                                    <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse shadow-[0_0_8px_#C9A227]"></span>
                                    <h3 className="text-xs font-bold tracking-[0.2em] text-primary-400 uppercase">{project.client}</h3>
                                </motion.div>
                                <h4 className="text-3xl lg:text-5xl font-display font-bold text-text-primary mb-8 leading-tight drop-shadow-lg">{project.title}</h4>
                                <ul className="space-y-4 mb-10">
                                    {project.highlights?.map((hl, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.4 + (i * 0.1) }}
                                            className="flex items-start gap-4 text-text-secondary text-lg group"
                                        >
                                            <span className="w-1.5 h-1.5 mt-2.5 rounded-full bg-primary-500 flex-shrink-0 shadow-[0_0_10px_rgba(201,162,39,0.5)] group-hover:scale-150 transition-transform duration-300" />
                                            <span className="leading-relaxed group-hover:text-gray-300 transition-colors">{hl}</span>
                                        </motion.li>
                                    ))}
                                </ul>
                                <Button asChild variant="outline" size="lg" className="border-primary-500/50 text-primary-400 hover:bg-primary-500 hover:text-bg-dark rounded-sm text-lg px-8 py-6 transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0)] hover:shadow-[0_0_20px_rgba(201,162,39,0.3)]">
                                    <Link to="/contact">Request Case Study</Link>
                                </Button>
                            </div>
                            <div className={`relative ${idx % 2 === 1 ? 'md:col-start-1' : ''}`}>
                                {/* Decorative frame */}
                                <div className={`absolute top-6 ${idx % 2 === 0 ? '-right-6' : '-left-6'} w-full h-full border-2 border-primary-500/20 z-0 rounded-sm`}></div>

                                <div className="relative z-10 grid grid-cols-2 gap-4">
                                    {/* Main Image */}
                                    <div className="col-span-2 overflow-hidden rounded-sm bg-surface aspect-[16/9] shadow-2xl relative group cursor-pointer">
                                        <div className="absolute inset-0 bg-primary-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                        <img
                                            src={resolveImage(project.media?.[0] || project.image, { category: 'projects', index: idx * 2 })}
                                            alt={project.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                                        />
                                    </div>
                                    {/* Secondary Images */}
                                    <div className="overflow-hidden rounded-sm bg-surface aspect-square shadow-xl relative group cursor-pointer">
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                        <img
                                            src={resolveImage(project.media?.[1] || project.image, { category: 'projects', index: idx * 2 + 1 })}
                                            alt="Detail 1"
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                        />
                                    </div>
                                    <div className="overflow-hidden rounded-sm bg-surface aspect-square shadow-xl relative group cursor-pointer">
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                        <img
                                            src={resolveImage(project.media?.[2] || project.image, { category: 'projects', index: idx * 2 + 2 })}
                                            alt="Detail 2"
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                        />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProjectsShowcase;
