import { resolveImage } from '../../lib/resolveImage';

const TwoColumn = ({ title, left, right, image }) => {
    return (
        <section className="py-24 bg-bg-light border-y border-white/5">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl lg:text-5xl font-display font-bold mb-16 text-center text-text-primary">{title}</h2>

                {image && (
                    <div className="mb-20 rounded-sm overflow-hidden shadow-2xl max-h-[500px] border border-white/10 relative group">
                        <img src={resolveImage(image)} alt={title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" />
                        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/50 to-transparent"></div>
                    </div>
                )}

                <div className="grid md:grid-cols-2 gap-12">
                    <div className="p-10 glass-panel rounded-sm border-l-4 border-primary-500/50 hover:border-primary-500 transition-all duration-300">
                        <h3 className="text-2xl font-display font-bold mb-6 text-text-primary">{left.title}</h3>
                        <p className="text-text-secondary leading-relaxed text-lg">{left.body}</p>
                    </div>
                    <div className="p-10 glass-panel rounded-sm border-l-4 border-secondary-500/50 hover:border-secondary-500 transition-all duration-300">
                        <h3 className="text-2xl font-display font-bold mb-6 text-text-primary">{right.title}</h3>
                        <p className="text-text-secondary leading-relaxed text-lg">{right.body}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TwoColumn;
