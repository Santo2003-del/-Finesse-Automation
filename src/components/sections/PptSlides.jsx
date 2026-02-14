import React from 'react';

const PptSlides = ({ title, slides }) => {
    return (
        <section className="py-16 bg-gray-100">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-10 text-center">{title}</h2>
                <div className="space-y-20">
                    {slides.map((slide) => (
                        <div key={slide.slide} className="bg-white p-6 rounded-xl shadow-md" id={`slide-${slide.slide}`}>
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold text-gray-800">Slide {slide.slide}: {slide.title}</h3>
                            </div>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    {slide.content.map((text, i) => (
                                        <p key={i} className="text-gray-700 whitespace-pre-wrap">{text}</p>
                                    ))}
                                </div>
                                <div className="grid grid-cols-1 gap-4">
                                    {slide.images.map((img, i) => (
                                        <img key={i} src={`/${img}`} alt={`Slide ${slide.slide} img ${i}`} className="rounded border border-gray-200" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PptSlides;
