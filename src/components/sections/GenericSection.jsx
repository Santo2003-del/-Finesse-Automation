import React from 'react';

const GenericSection = ({ type, title, ...props }) => {
    return (
        <section className="py-20 bg-bg border-y border-red-500/20">
            <div className="container mx-auto px-6">
                <div className="bg-surface/50 border border-primary-500/20 p-8 rounded-sm">
                    <h3 className="text-xl font-mono text-primary-500 mb-4">
                        ⚠️ Generic Render: <span className="text-white">{type}</span>
                    </h3>
                    {title && <h2 className="text-3xl font-bold text-text-primary mb-6">{title}</h2>}
                    <div className="space-y-2 font-mono text-sm text-text-secondary overflow-x-auto">
                        <pre className="whitespace-pre-wrap">
                            {JSON.stringify(props, null, 2)}
                        </pre>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GenericSection;
