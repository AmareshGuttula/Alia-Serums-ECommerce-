"use client";

import React from "react";
import { motion } from "framer-motion";

import Link from "next/link";
import ProductCard from "./ProductCard";

const BestSellers = () => {
    const products = [
        {
            name: "5% Salicylic Serum",
            description: "Deep exfoliation for clear, refined pores and skin texture.",
            price: "$45.00",
            image: "/images/1.png",
        },
        {
            name: "HydraGlow Moisturiser",
            description: "Intense hydration with hyaluronic acid for a radiant finish.",
            price: "$32.00",
            image: "/images/2.png",
        },
        {
            name: "Peptide Lip Balm",
            description: "Advanced peptide complex for plumper, smoother lips.",
            price: "$24.00",
            image: "/images/3.png",
        },
        {
            name: "Clarify Cleanser",
            description: "Gentle yet effective cleansing to remove impurities and balance oils.",
            price: "$28.00",
            image: "/images/4.png",
        },
    ];

    return (
        <section className="py-32 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
                    <div className="max-w-xl">
                        <span className="text-[10px] uppercase tracking-[0.4em] text-grey/60 mb-4 block">Our Curation</span>
                        <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">Best Sellers</h2>
                        <div className="w-16 h-[1px] bg-blue-accent/30" />
                    </div>
                    <Link href="/shop" className="text-[10px] uppercase tracking-[0.3em] text-grey hover:text-blue-accent transition-all mt-8 md:mt-0 border-b border-transparent hover:border-blue-accent pb-1">
                        Discover the collection
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-10 max-w-7xl mx-auto">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 1, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <ProductCard {...product} />
                        </motion.div>
                    ))}
                </div>

                {/* Bottom View All Button */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, duration: 1 }}
                    className="flex justify-center mt-20"
                >
                    <Link href="/shop" className="px-12 py-5 border border-foreground/10 rounded-full text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-foreground hover:text-white transition-all duration-500 soft-shadow group">
                        View All Products
                        <span className="inline-block transition-transform duration-500 group-hover:translate-x-2 ml-4">→</span>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default BestSellers;
