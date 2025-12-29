"use client";

import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden bg-beige">
            {/* Background Image Container */}
            <div className="absolute inset-0 z-0">
                <div
                    className="w-full h-full bg-cover bg-[center_top] md:bg-center bg-no-repeat"
                    style={{
                        backgroundImage: "url('/images/alia.png')",
                        backgroundColor: "#F2EFE9",
                    }}
                />
                {/* Subtle overlay for consistent contrast */}
                <div className="absolute inset-0 bg-black/5" />
            </div>

            {/* Content Container - Editorial Grid */}
            <div className="relative z-10 h-full w-full container mx-auto px-6 py-24 flex flex-col justify-between pointer-events-none">
                {/* Top Part: ALIA */}
                <div className="flex justify-start pt-12">
                    <motion.h1
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[clamp(4rem,15vw,12rem)] font-serif leading-none tracking-tighter text-foreground"
                    >
                        ALIA
                    </motion.h1>
                </div>

                {/* Center: Strategic Empty Space for the Face Focal Point */}
                <div className="flex-grow" aria-hidden="true" />

                {/* Bottom Part: SERUM + Tagline */}
                <div className="flex flex-col md:flex-row items-end justify-between pb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
                        className="text-left w-full md:w-auto mb-8 md:mb-0"
                    >
                        <p className="text-sm md:text-lg font-light tracking-[0.5em] uppercase text-grey mb-2">
                            Analyze. Customize. Glow.
                        </p>
                        <div className="w-24 h-[1px] bg-foreground/30" />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="text-[clamp(4rem,15vw,12rem)] font-serif leading-none tracking-tighter text-foreground text-right"
                    >
                        SERUM
                    </motion.h1>
                </div>
            </div>

            {/* Luxury Side Detail */}
            <div className="absolute top-1/2 -translate-y-1/2 right-6 hidden lg:block overflow-hidden">
                <motion.p
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="text-[10px] uppercase tracking-[0.6em] text-grey/60 vertical-text"
                    style={{ writingMode: "vertical-rl" }}
                >
                    Scientifically Proven — Dermatologist Tested
                </motion.p>
            </div>
        </section>
    );
};

export default Hero;
