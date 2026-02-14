import React from 'react';

const PdfPages = ({ title, pages }) => {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-10 text-center">{title}</h2>
                <div className="space-y-20">
                    {Object.values(pages).flat().map((page) => (
                        <div key={page.page} className="border-b pb-12 mb-12 last:border-0">
                            <h3 className="text-lg font-semibold text-gray-500 mb-4 uppercase">PDF Page {page.page}</h3>
                            <h4 className="text-2xl font-bold mb-4">{page.title}</h4>
                            <p className="text-gray-700 whitespace-pre-wrap mb-8">{page.text}</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {page.images.map((img, i) => (
                                    <img key={i} src={`/${img}`} alt={`Page ${page.page} img ${i}`} className="rounded shadow-sm" />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PdfPages;
