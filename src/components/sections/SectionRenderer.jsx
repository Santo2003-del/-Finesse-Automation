import React from 'react';
import Hero from './Hero';
import FeatureCards from './FeatureCards';
import ServicesGrid from './ServicesGrid';
import Stats from './Stats';
import List from './List';
import Content from './Content';
import TwoColumn from './TwoColumn';
import ProblemSolution from './ProblemSolution';
import Team from './Team';
import ImageSection from './ImageSection';
import Gallery from './Gallery';
import ProjectsGrid from './ProjectsGrid';
import ProjectsShowcase from './ProjectsShowcase';
import LogosGrid from './LogosGrid';
import ContactForm from './ContactForm';
import Cta from './Cta';
import Downloads from './Downloads';
import PptSlides from './PptSlides';
import PdfPages from './PdfPages';
import GenericSection from './GenericSection';
import { motion } from 'framer-motion';

const SectionRenderer = ({ sections }) => {
    if (!sections || !Array.isArray(sections)) return null;

    return (
        <div className="flex flex-col">
            {sections.map((section, index) => {
                const Component = getComponentForType(section.type);
                if (!Component) {
                    console.warn(`No component found for type: ${section.type}`);
                    return <GenericSection key={`${section.type}-${index}`} {...section} />;
                }

                if (section.type === 'hero') {
                    return <Component key={`${section.type}-${index}`} {...section} />;
                }

                return (
                    <motion.div
                        key={`${section.type}-${index}`}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <Component {...section} />
                    </motion.div>
                );
            })}
        </div>
    );
};

const getComponentForType = (type) => {
    switch (type) {
        case 'hero': return Hero;
        case 'featureCards': return FeatureCards;
        case 'servicesGrid': return ServicesGrid;
        case 'stats': return Stats;
        case 'list': return List;
        case 'content': return Content;
        case 'twoColumn': return TwoColumn;
        case 'problemSolution': return ProblemSolution;
        case 'team': return Team;
        case 'imageSection': return ImageSection;
        case 'gallery': return Gallery;
        case 'projectsGrid': return ProjectsGrid;
        case 'projectsShowcase': return ProjectsShowcase;
        case 'logosGrid': return LogosGrid;
        case 'form': return ContactForm;
        case 'contact': return ContactForm;
        case 'cta': return Cta;
        case 'downloads': return Downloads;
        case 'pptSlides': return PptSlides;
        case 'pdfPages': return PdfPages;
        default: return null;
    }
};

export default SectionRenderer;
