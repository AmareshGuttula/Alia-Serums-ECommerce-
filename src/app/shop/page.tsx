"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

const products = [
    {
        name: "5% Salicylic Serum",
        description: "Deep exfoliation for clear, refined pores and skin texture.",
        price: "$45.00",
        image: "/images/1.png",
        category: "Serums"
    },
    {
        name: "HydraGlow Moisturiser",
        description: "Intense hydration with hyaluronic acid for a radiant finish.",
        price: "$32.00",
        image: "/images/2.png",
        category: "Moisturizers"
    },
    {
        name: "Peptide Lip Balm",
        description: "Advanced peptide complex for plumper, smoother lips.",
        price: "$24.00",
        image: "/images/3.png",
        category: "Lip Care"
    },
    {
        name: "Clarify Cleanser",
        description: "Gentle yet effective cleansing to remove impurities and balance oils.",
        price: "$28.00",
        image: "/images/4.png",
        category: "Cleansers"
    },
    {
        name: "Vitamin C Brightening Serum",
        description: "Potent antioxidant formula for a brighter, more even skin tone.",
        price: "$48.00",
        image: "/images/5.png",
        category: "Serums"
    },
    {
        name: "Retinol Night Repair",
        description: "Overnight renewal to reduce fine lines and improve skin elasticity.",
        price: "$55.00",
        image: "/images/6.png",
        category: "Serums"
    },
    {
        name: "Niacinamide Oil Control",
        description: "Minimizes pores and balances sebum for a matte, clear complexion.",
        price: "$36.00",
        image: "/images/7.png",
        category: "Treatments"
    },
    {
        name: "Mineral Sun Shield SPF 50",
        description: "Broad-spectrum protection with a lightweight, non-greasy finish.",
        price: "$30.00",
        image: "/images/8.png",
        category: "Sun Care"
    },
    {
        name: "Eye Recovery Complex",
        description: "Targets dark circles and puffiness with cooling botanical extracts.",
        price: "$42.00",
        image: "/images/9.png",
        category: "Treatments"
    },
    {
        name: "Squalane Face Oil",
        description: "Pure plant-derived squalane to lock in moisture and soften skin.",
        price: "$38.00",
        image: "/images/10.png",
        category: "Oils"
    }
];

const ShopPage = () => {
    const [selectedCategory, setSelectedCategory] = React.useState("All");
    const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];

    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <main className="min-h-screen bg-background">
            <Navbar />

            {/* Shop Header */}
            <section className="pt-40 pb-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="max-w-xl">
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                                className="text-[10px] uppercase tracking-[0.4em] text-grey/60 mb-4 block"
                            >
                                Shop All
                            </motion.span>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.1 }}
                                className="text-5xl md:text-7xl font-serif mb-6 leading-tight"
                            >
                                The Collection
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="text-grey text-lg font-light leading-relaxed max-w-md"
                            >
                                Discover our curated range of high-performance skincare essentials, designed for the minimalist who values scientific results.
                            </motion.p>
                        </div>

                        {/* Brand Image Addition */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: 20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                            className="w-full md:w-1/2 lg:w-[450px] aspect-[4/5] rounded-[40px] overflow-hidden soft-shadow border border-foreground/5"
                        >
                            <div
                                className="w-full h-full bg-cover bg-center transition-transform duration-[2000ms] hover:scale-110"
                                style={{ backgroundImage: "url('/images/alia2.png')" }}
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Filtering Section */}
            <section className="sticky top-20 z-30 bg-white/80 backdrop-blur-md border-y border-foreground/5 mb-16">
                <div className="container mx-auto px-6 overflow-x-auto no-scrollbar py-4">
                    <div className="flex items-center space-x-8 min-w-max">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`text-[10px] uppercase tracking-[0.3em] transition-all duration-300 ${selectedCategory === category
                                    ? "text-blue-accent font-bold"
                                    : "text-grey hover:text-foreground"
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Product Grid */}
            <section className="pb-40 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 max-w-7xl mx-auto">
                        {filteredProducts.map((product, index) => (
                            <motion.div
                                key={product.name}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            >
                                <ProductCard {...product} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default ShopPage;
