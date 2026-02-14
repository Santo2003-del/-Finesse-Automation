import React from 'react';
import SectionRenderer from '../../components/sections/SectionRenderer';
import { getPageContent } from '../../content/getContent';

const PageWrapper = ({ pageKey }) => {
    const pageData = getPageContent(pageKey);

    if (!pageData) {
        return (
            <div className="py-20 text-center">
                <h1 className="text-2xl font-bold text-red-500">Page Not Found</h1>
                <p>Content for "{pageKey}" could not be loaded.</p>
            </div>
        );
    }

    return (
        <>

            <SectionRenderer sections={pageData.sections} />


        </>
    );
};

export default PageWrapper;
