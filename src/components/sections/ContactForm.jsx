import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Textarea';
import api from '../../lib/api';
import { Loader2, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import Toast from '../ui/Toast';

const ContactForm = ({ title, subtitle, fields, submitLabel, apiEndpoint }) => {
    const [formData, setFormData] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState(null); // success | error

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setStatus(null);
        try {
            await api.post(apiEndpoint || '/api/leads', { ...formData, source: 'web_quote_request' });
            setStatus('success');
            setFormData({});
            setTimeout(() => setStatus(null), 5000);
        } catch (error) {
            console.error(error);
            setStatus('error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="quote" className="py-24 bg-bg-light relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:32px_32px] pointer-events-none" />

            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-text-primary">
                        {title || "Request a Quote"}
                    </h2>
                    <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto">
                        {subtitle || "Tell us about your automation needs. Our engineering team will analyze your requirements and provide a detailed proposal."}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <form onSubmit={handleSubmit} className="bg-surface/80 backdrop-blur-xl p-8 md:p-12 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
                        {/* Shimmer Effect on Top Border */}
                        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

                        <div className="grid md:grid-cols-2 gap-8">
                            {fields.map((field, index) => (
                                <div key={field.name} className={`space-y-3 ${field.type === 'textarea' ? 'md:col-span-2' : ''}`}>
                                    <label htmlFor={field.name} className="flex text-sm font-semibold tracking-wide text-text-secondary uppercase">
                                        {field.label} {field.required && <span className="text-primary-500 ml-1">*</span>}
                                    </label>

                                    {field.type === 'textarea' ? (
                                        <Textarea
                                            id={field.name}
                                            name={field.name}
                                            required={field.required}
                                            onChange={handleChange}
                                            value={formData[field.name] || ''}
                                            rows={5}
                                            className="bg-bg-dark/50 border-white/10 text-text-primary focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all rounded-lg p-4 resize-none"
                                            placeholder="Describe your project requirements, challenges, and goals..."
                                        />
                                    ) : (
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            type={field.type}
                                            required={field.required}
                                            onChange={handleChange}
                                            value={formData[field.name] || ''}
                                            className="bg-bg-dark/50 border-white/10 text-text-primary focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all rounded-lg h-12 px-4"
                                            placeholder={field.label}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="mt-10">
                            <Button
                                type="submit"
                                size="lg"
                                className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white font-bold text-lg py-6 rounded-lg shadow-lg hover:shadow-primary-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Processing...</>
                                ) : (
                                    <span className="flex items-center justify-center">
                                        {submitLabel || "Get Your Free Quote"} <Send className="ml-2 h-5 w-5" />
                                    </span>
                                )}
                            </Button>
                        </div>

                        {/* Security Badge */}
                        <div className="mt-6 text-center">
                            <p className="text-xs text-text-muted flex items-center justify-center gap-2 opacity-60">
                                <span className="w-2 h-2 bg-green-500 rounded-full inline-block animate-pulse"></span>
                                Secure 256-bit SSL Encrypted Transmission
                            </p>
                        </div>
                    </form>
                </motion.div>

                {/* Status Messages */}
                {status && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`mt-6 p-4 rounded-lg flex items-center gap-3 ${status === 'success' ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-red-500/10 border border-red-500/20 text-red-400'}`}
                    >
                        {status === 'success' ? (
                            <>
                                <CheckCircle2 className="h-6 w-6 flex-shrink-0" />
                                <div>
                                    <p className="font-bold">Request Received Successfully!</p>
                                    <p className="text-sm opacity-90">Our team will review your requirements and reach out within 24 hours.</p>
                                </div>
                            </>
                        ) : (
                            <>
                                <AlertCircle className="h-6 w-6 flex-shrink-0" />
                                <div>
                                    <p className="font-bold">Submission Failed</p>
                                    <p className="text-sm opacity-90">Please check your internet connection and try again.</p>
                                </div>
                            </>
                        )}
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default ContactForm;
