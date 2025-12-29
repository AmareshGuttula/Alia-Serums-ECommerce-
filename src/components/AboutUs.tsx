"use client";

import React from "react";
import { motion } from "framer-motion";

const InfoCard = ({ title, text, index }: { title: string; text: string; index: number }) => {
    return (
        <motion.div
            whileHover={{ scale: 1.02 }}
            className="glass p-8 rounded-brand flex flex-col items-center text-center soft-shadow"
        >
            <div className="w-full aspect-square bg-beige rounded-brand mb-8 overflow-hidden">
                <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url('/images/${index + 6}.png')` }}
                />
            </div>
            <h3 className="text-2xl font-serif mb-4">{title}</h3>
            <p className="text-grey text-sm leading-relaxed">{text}</p>
        </motion.div>
    );
};

const AboutUs = () => {
    const cards = [
        {
            title: "Rooted in Science",
            text: "Our journey began in the lab. We use clinically proven ingredients to solve complex skin concerns without irritation.",
        },
        {
            title: "Skincare Made For You",
            text: "Every skin is unique. Our modular approach allows you to build a routine that adapts to your environment and hormones.",
        },
        {
            title: "Innovative Formulation",
            text: "We leverage cutting-edge delivery systems to ensure active ingredients penetrate deep where they matter most.",
        },
    ];

    return (
        <section className="py-24 px-6 bg-beige/30">
            <div className="container mx-auto">
                <div className="max-w-3xl mx-auto text-center mb-20">
                    <h2 className="text-5xl font-serif mb-6">Born from Expertise</h2>
                    <p className="text-grey uppercase tracking-[0.3em] text-xs">Innovation in every drop</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cards.map((card, index) => (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                        >
                            <InfoCard {...card} index={index} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
