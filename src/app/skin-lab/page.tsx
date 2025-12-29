"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Beaker, ShieldCheck, Zap, Droplets } from "lucide-react";

const SkinLabPage = () => {
    const ingredients = [
        {
            name: "Salicylic Acid 5%",
            role: "Deep Exfoliation",
            scientific: "Beta Hydroxy Acid (BHA)",
            desc: "A lipophilic BHA that penetrates deep into pores to dissolve cellular debris and regulate sebum production.",
            image: "/images/2.png"
        },
        {
            name: "Hyaluronic Matrix",
            role: "Intense Hydration",
            scientific: "Triple-Molecule Weight HA",
            desc: "Multi-layered hydration that reaches different epidermal depths for immediate plumping and long-term moisture retention.",
            image: "/images/5.png"
        },
        {
            name: "Botanical Retinoid",
            role: "Cellular Renewal",
            scientific: "Bakuchiol Complex",
            desc: "A natural alternative to retinol that provides anti-aging benefits without the typical irritation or sun sensitivity.",
            image: "/images/8.png"
        }
    ];

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar />

            {/* Scientific Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute top-0 right-0 w-[60%] h-full opacity-20 pointer-events-none">
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.5 }}
                        className="w-full h-full bg-no-repeat bg-contain bg-right"
                        style={{ backgroundImage: "url('/images/alia.png')" }}
                    />
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-3xl">
                        <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-[10px] uppercase tracking-[0.5em] text-blue-accent mb-6 block font-bold"
                        >
                            Molecular Science
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-5xl md:text-7xl font-serif leading-tight mb-8"
                        >
                            The Science of <br /> <span className="italic">Pure Radiance</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-lg text-grey font-light leading-relaxed mb-12 max-w-xl"
                        >
                            At the Alia Skin Lab, we decode the biological rhythm of your skin. Our chemists synthesize traditional botanical wisdom with groundbreaking molecular precision.
                        </motion.p>
                    </div>
                </div>

                {/* Floating Lab Elements Backdrop */}
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
            </section>

            {/* Molecular Advantage Grid */}
            <section className="py-24 bg-white/40 backdrop-blur-sm">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { icon: <Beaker size={24} />, title: "Precision Formulation", desc: "Concentrations optimized for cellular absorption." },
                            { icon: <ShieldCheck size={24} />, title: "Clean Shield", desc: "Non-comedogenic and dermatologically certified safe." },
                            { icon: <Zap size={24} />, title: "Rapid Efficacy", desc: "Fast-acting molecules for visible overnight results." },
                            { icon: <Droplets size={24} />, title: "Bio-Availability", desc: "Ingredients that mimic skin's natural lipid structure." },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-8 rounded-[32px] border border-foreground/5 bg-white/50 hover:bg-white transition-all duration-500 hover:soft-shadow"
                            >
                                <div className="text-blue-accent mb-6">{item.icon}</div>
                                <h3 className="text-sm font-bold uppercase tracking-widest mb-3">{item.title}</h3>
                                <p className="text-xs text-grey font-light leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Detailed Ingredient Analysis */}
            <section className="py-32">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl font-serif mb-4">Core Active Analysis</h2>
                        <p className="text-grey font-light tracking-wide uppercase text-[10px]">What drives our formulas</p>
                    </div>

                    <div className="space-y-12">
                        {ingredients.map((ing, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className={`flex flex-col md:flex-row items-center gap-12 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                <div className="w-full md:w-1/2 aspect-square relative rounded-[40px] overflow-hidden bg-beige/30">
                                    <img
                                        src={ing.image}
                                        alt={ing.name}
                                        className="w-full h-full object-contain p-20 mix-blend-multiply transition-transform duration-1000 hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-accent/5 to-transparent" />
                                </div>
                                <div className="w-full md:w-1/2">
                                    <span className="text-blue-accent text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">{ing.scientific}</span>
                                    <h3 className="text-3xl font-serif mb-6">{ing.name}</h3>
                                    <p className="text-lg text-grey font-light leading-relaxed mb-8">
                                        {ing.desc}
                                    </p>
                                    <div className="flex items-center gap-4 py-4 px-6 rounded-full border border-foreground/5 bg-white w-fit soft-shadow-sm">
                                        <div className="w-2 h-2 rounded-full bg-blue-accent animate-pulse" />
                                        <span className="text-xs uppercase tracking-widest font-bold">Primary Action: {ing.role}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* The Lab Method */}
            <section className="py-32 bg-foreground text-white">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto"
                    >
                        <h2 className="text-5xl font-serif mb-16">The Alia Methodology</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
                            <div className="space-y-4">
                                <span className="text-4xl font-serif text-white/20">01</span>
                                <h4 className="text-xl font-serif">Deep Sourcing</h4>
                                <p className="text-white/60 text-sm font-light leading-relaxed">We source raw minerals and botanicals from remote climates where survival adapts to purity.</p>
                            </div>
                            <div className="space-y-4">
                                <span className="text-4xl font-serif text-white/20">02</span>
                                <h4 className="text-xl font-serif">Molecular Synthesis</h4>
                                <p className="text-white/60 text-sm font-light leading-relaxed">Our lab employs cold-press extraction to preserve the molecular integrity of every active agent.</p>
                            </div>
                            <div className="space-y-4">
                                <span className="text-4xl font-serif text-white/20">03</span>
                                <h4 className="text-xl font-serif">Clinical Validation</h4>
                                <p className="text-white/60 text-sm font-light leading-relaxed">Rigorous third-party testing ensures zero irritation and maximum bio-compatibility for all skins.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default SkinLabPage;
