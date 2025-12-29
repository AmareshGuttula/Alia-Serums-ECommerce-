"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";

interface FAQItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
}

const FAQItem = ({ question, answer, isOpen, onClick }: FAQItemProps) => {
    return (
        <div className="mb-4">
            <button
                onClick={onClick}
                className={`w-full text-left p-6 md:p-8 rounded-[24px] transition-all duration-500 flex items-center justify-between border ${isOpen
                        ? "bg-white/10 border-white/20 backdrop-blur-xl soft-shadow"
                        : "bg-white/5 border-white/10 hover:border-white/20 backdrop-blur-md"
                    }`}
            >
                <div className="pr-8">
                    <h3 className={`text-sm md:text-base font-medium transition-colors duration-300 ${isOpen ? "text-blue-accent" : "text-foreground"}`}>
                        {question}
                    </h3>
                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                className="overflow-hidden"
                            >
                                <p className="mt-4 text-[13px] md:text-sm text-grey font-light leading-relaxed">
                                    {answer}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${isOpen ? "bg-foreground text-white rotate-0" : "bg-white/20 text-foreground rotate-0 hover:bg-white/30"}`}>
                    {isOpen ? <X size={14} /> : <Plus size={14} />}
                </div>
            </button>
        </div>
    );
};

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            question: "How often should I use the 5% Salicylic Serum?",
            answer: "For most skin types, we recommend starting with 2-3 times a week. Gradually increase to every other night or every night as your skin builds tolerance. Always follow with a moisturizer.",
        },
        {
            question: "Is Alia Serum suitable for sensitive skin?",
            answer: "Yes, our formulas are dermatologically tested and designed with a minimalist approach to minimize irritation. We recommend patch testing any new product before full application.",
        },
        {
            question: "Can I layer Vitamin C with Retinol?",
            answer: "We recommend using Vitamin C in your morning routine for antioxidant protection and Retinol in the evening for overnight repair. Layering them simultaneously can sometimes lead to sensitivity.",
        },
        {
            question: "When will I see results from the HydraGlow Moisturiser?",
            answer: "You'll feel an immediate boost in hydration. Visible improvements in skin radiance and texture typically appearing after 2-4 weeks of consistent daily use.",
        },
    ];

    return (
        <section className="py-32 bg-background relative overflow-hidden">
            {/* Subtle background detail */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-accent/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-3xl mx-auto text-center mb-20">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[10px] uppercase tracking-[0.4em] text-grey/60 mb-4 block"
                    >
                        Trusted By Thousands
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-serif leading-tight"
                    >
                        Frequently Asked Questions
                    </motion.h2>
                </div>

                <div className="max-w-2xl mx-auto">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                        >
                            <FAQItem
                                {...faq}
                                isOpen={openIndex === index}
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
