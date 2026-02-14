import React from 'react';

const ProjectsGrid = ({ title, items }) => (
    <div className="py-12 container mx-auto text-center font-bold text-xl text-gray-500">
        {/* Reusing Showcase logic logic or creating simpler grid */}
        {title && <h2 className="text-2xl font-bold mb-6 text-gray-800">{title}</h2>}
        <p>Projects content is available in the "Projects" section.</p>
    </div>
);

export default ProjectsGrid;
