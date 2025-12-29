"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Recycle, Thermometer } from "lucide-react";

const TrustIcons = () => {
    const trustItems = [
        {
            icon: <Shield className="w-8 h-8" strokeWidth={1} />,
            title: "Clean Ingredients",
        },
        {
            icon: <Recycle className="w-8 h-8" strokeWidth={1} />,
            title: "Recyclable Packaging",
        },
        {
            icon: <Thermometer className="w-8 h-8" strokeWidth={1} />,
            title: "Dermatologist Tested",
        },
    ];

    return (
        <section className="py-20 border-y border-foreground/5 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-around space-y-12 md:space-y-0">
                    {trustItems.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            className="flex flex-col items-center text-center group"
                        >
                            <div className="mb-4 text-grey group-hover:text-blue-accent transition-colors duration-500">
                                {item.icon}
                            </div>
                            <h3 className="text-sm uppercase tracking-[0.2em] font-light text-grey">
                                {item.title}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustIcons;
