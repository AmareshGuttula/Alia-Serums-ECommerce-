"use client";

import React from "react";
import { motion } from "framer-motion";

const HighlightBanner = () => {
    return (
        <section className="py-24 px-6 md:px-12 bg-white">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Left: Image Container */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative aspect-[4/5] bg-beige rounded-brand overflow-hidden"
                >
                    <div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: "url('/images/5.png')" }}
                    />
                </motion.div>

                {/* Right: Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="flex flex-col items-start"
                >
                    <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-8">
                        Skincare doesn’t need to come with compromises.
                    </h2>
                    <p className="text-lg text-grey mb-12 max-w-md">
                        We believe in science-backed formulations that respect your skin's natural barrier while delivering visible results.
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-10 py-5 bg-blue-accent text-white uppercase tracking-widest text-sm rounded-brand hover:brightness-110 transition-all soft-shadow"
                    >
                        Analyze My Skin
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default HighlightBanner;
