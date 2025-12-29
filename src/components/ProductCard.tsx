"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface ProductCardProps {
    image: string;
    name: string;
    description: string;
    price: string;
}

import { useCart } from "@/context/CartContext";

const ProductCard = ({ image, name, description, price }: ProductCardProps) => {
    const { addToCart, cartItems } = useCart();
    const isAdded = cartItems.some(item => item.id === name);

    const handleAddToCart = () => {
        addToCart({ name, price, image });
    };

    return (
        <motion.div
            whileHover={{
                y: -8,
                boxShadow: "0 20px 40px -20px rgba(0,0,0,0.04)"
            }}
            className="group relative h-[480px] w-full rounded-[32px] transition-shadow duration-500"
        >
            {/* Main Card Body with Fade-In */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full w-full rounded-[32px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-[12px] soft-shadow transition-all duration-700 group-hover:backdrop-blur-[16px] group-hover:border-white/20 group-hover:bg-white/10"
            >

                {/* Product Image Area (Full Coverage) */}
                <div className="relative h-full w-full">
                    <motion.div
                        className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                        style={{
                            backgroundImage: `url(${image})`,
                        }}
                    />
                </div>

                {/* Product Information Overlay (Bottom Section) */}
                <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-white/80 via-white/40 to-transparent backdrop-blur-[12px] p-6 flex flex-col justify-between">
                    <div>
                        <h3 className="text-lg font-medium text-foreground tracking-tight mb-1">{name}</h3>
                        <p className="text-[10px] text-grey leading-relaxed line-clamp-1 font-light tracking-wide italic">
                            {description}
                        </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                        <p className="text-lg font-sans font-semibold text-blue-accent tracking-tighter tabular-nums">{price}</p>

                        {/* Action Row */}
                        <div className="flex items-center space-x-2">
                            <motion.button
                                whileHover={{ scale: 1.1, backgroundColor: "rgba(0,0,0,0.05)" }}
                                className="w-8 h-8 rounded-full border border-foreground/10 flex items-center justify-center text-foreground/60 backdrop-blur-md transition-all"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                            </motion.button>

                            <motion.button
                                onClick={handleAddToCart}
                                whileHover={{ scale: 1.02, backgroundColor: isAdded ? "rgba(34, 197, 94, 0.1)" : "rgba(0,0,0,0.1)", boxShadow: "0 0 20px rgba(0,0,0,0.05)" }}
                                whileTap={{ scale: 0.98 }}
                                className={`px-4 py-2 backdrop-blur-xl border border-foreground/10 text-[9px] uppercase tracking-[0.2em] font-bold rounded-full soft-shadow transition-all duration-300 min-w-[110px] ${isAdded ? "text-green-600 bg-green-500/5" : "text-foreground bg-foreground/5"
                                    }`}
                            >
                                <AnimatePresence mode="wait">
                                    <motion.span
                                        key={isAdded ? "added" : "add"}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {isAdded ? "Added" : "Add to Cart"}
                                    </motion.span>
                                </AnimatePresence>
                            </motion.button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default ProductCard;
