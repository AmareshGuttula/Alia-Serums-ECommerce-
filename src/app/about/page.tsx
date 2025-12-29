"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AboutPage = () => {
    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[80vh] w-full overflow-hidden bg-beige">
                <div className="absolute inset-0 z-0">
                    <motion.div
                        initial={{ scale: 1.1, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: "url('/images/about.png')" }}
                    />
                    <div className="absolute inset-0 bg-black/10" />
                </div>

                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="text-[10px] uppercase tracking-[0.5em] text-white/80 mb-6 block"
                    >
                        Established 2024
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                        className="text-6xl md:text-8xl font-serif text-white leading-tight"
                    >
                        Our Story
                    </motion.h1>
                </div>
            </section>

            {/* Content Section - The Philosophy */}
            <section className="py-32 bg-white">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span className="text-[10px] uppercase tracking-[0.4em] text-grey/60 mb-8 block text-center">Our Philosophy</span>
                            <h2 className="text-3xl md:text-5xl font-serif leading-tight text-center mb-16 px-4">
                                Redefining skincare through the lens of minimal science and maximal radiance.
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-grey font-light leading-relaxed text-lg">
                                <p>
                                    Alia Serum was born from a singular vision: to strip away the noise of the beauty industry and return to what truly matters—clinically proven ingredients delivered in their most potent, pure forms. We believe that your skin doesn't need a ten-step routine; it needs the *right* two steps.
                                </p>
                                <p>
                                    Our journey began in a small boutique lab, where we obsessed over the synergy between traditional botanicals and modern molecular science. Every formula we create is a testament to this balance, ensuring that your skin receives deep, lasting transformation without compromise.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values Grid */}
            <section className="pb-40 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            {
                                title: "Scientific Precision",
                                description: "Every drop is backed by peer-reviewed research and dermatologist-grade active ingredients."
                            },
                            {
                                title: "Minimalist Ethics",
                                description: "We prioritize fewer, higher-quality ingredients over fillers, ensuring maximum compatibility and results."
                            },
                            {
                                title: "Conscious Luxury",
                                description: "Premium glass packaging and sustainable sourcing that honors both your skin and the planet."
                            }
                        ].map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.8 }}
                                className="p-12 rounded-[40px] bg-beige/50 border border-foreground/5 hover:bg-beige transition-colors duration-500"
                            >
                                <h3 className="text-xl font-serif mb-6">{value.title}</h3>
                                <p className="text-grey text-sm leading-relaxed font-light">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-24 bg-foreground text-white text-center">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-serif mb-12">Experience the Glow</h2>
                        <a href="/shop" className="inline-block px-12 py-5 border border-white/20 rounded-full text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-white hover:text-foreground transition-all duration-500">
                            Explore the collection
                        </a>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default AboutPage;
