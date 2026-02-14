import contentMap from './contentMap.json';

export const getContentMap = () => {
    return contentMap;
};

export const getPageContent = (pageKey) => {
    if (!contentMap.pages) return null;

    // Direct lookup
    if (contentMap.pages[pageKey]) {
        return contentMap.pages[pageKey];
    }

    // Special case for deck if defined elsewhere or needs synthesis
    if (pageKey === 'deck') {
        const deckPage = contentMap.pages.deck || {
            meta: { title: "Deck – Finesse Automations" },
            sections: [
                { type: "notice", title: "Archive", body: "Complete slide and page archive." },
                { type: "pptSlides", title: "Presentation Slides", slides: contentMap.pptSlides || [] },
                { type: "pdfPages", title: "PDF Pages", pages: contentMap.pdfPages || [] }
            ]
        };
        return deckPage;
    }

    return null;
};
