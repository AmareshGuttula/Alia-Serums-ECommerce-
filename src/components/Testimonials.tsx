"use client";

import React from "react";
import { motion, useMotionValue } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const TestimonialCard = ({ name, text, rating, image }: { name: string; text: string; rating: number; image: string }) => {
    return (
        <div className="h-full bg-beige/30 backdrop-blur-sm p-8 md:p-10 rounded-[40px] border border-foreground/5 soft-shadow mx-3 md:mx-4 select-none">
            <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center mb-6 md:mb-8">
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-full mr-4 p-[2px] border border-blue-accent/20 flex-shrink-0">
                        <div
                            className="w-full h-full rounded-full bg-cover bg-center"
                            style={{ backgroundImage: `url(${image})` }}
                        />
                    </div>
                    <div>
                        <h4 className="font-serif text-lg md:text-xl tracking-wide">{name}</h4>
                        <div className="flex text-blue-accent mt-1">
                            {[...Array(rating)].map((_, i) => (
                                <Star key={i} size={10} fill="currentColor" />
                            ))}
                        </div>
                    </div>
                </div>
                <div className="relative flex-grow">
                    <span className="absolute -top-4 -left-2 text-5xl md:text-6xl text-blue-accent/10 font-serif leading-none">"</span>
                    <p className="text-grey text-sm md:text-base italic leading-relaxed relative z-10">
                        {text}
                    </p>
                </div>
            </div>
        </div>
    );
};

const Testimonials = () => {
    const reviews = [
        {
            name: "Sarah Evans",
            text: "The Salicylic Serum transformed my skin in just two weeks. Finally, a brand that delivers on its promises and respects minimalism.",
            rating: 5,
            image: "/images/1.jpeg"
        },
        {
            name: "Sophia Miller",
            text: "Minimalist packaging, premium feel, and scientific results. Alia Serum is now my skincare staple for my daily routine.",
            rating: 5,
            image: "/images/2.jpeg"
        },
        {
            name: "Emma Thompson",
            text: "I love how gentle yet effective the Clarify Cleanser is. Perfect for my sensitive skin and leaves a beautiful glow.",
            rating: 5,
            image: "/images/3.jpeg"
        },
        {
            name: "Olivia Brown",
            text: "The hydration from the HydraGlow Moisturiser is unparalleled. My skin feels plump and radiant all day long.",
            rating: 5,
            image: "/images/1.jpeg"
        },
        {
            name: "Isabella Davis",
            text: "Finally found a peptide lip balm that actually works. My lips feel so much smoother and fuller after just a few uses.",
            rating: 5,
            image: "/images/2.jpeg"
        },
        {
            name: "Ava Johnson",
            text: "The entire collection is just stunning. From the packaging to the results, everything about Alia Serum is top-tier.",
            rating: 5,
            image: "/images/3.jpeg"
        },
    ];

    // Duplicate list for infinite loop (3 sets: [Prev-Set][Active-Set][Next-Set])
    const extendedReviews = [...reviews, ...reviews, ...reviews];

    // Start at the beginning of the middle set
    const [currentIndex, setCurrentIndex] = React.useState(reviews.length);
    const [itemsPerView, setItemsPerView] = React.useState(3);
    const [isTransitioning, setIsTransitioning] = React.useState(false);

    React.useEffect(() => {
        const updateItemsPerView = () => {
            if (window.innerWidth >= 1024) setItemsPerView(3);
            else if (window.innerWidth >= 768) setItemsPerView(2);
            else setItemsPerView(1);
        };

        updateItemsPerView();
        window.addEventListener("resize", updateItemsPerView);
        return () => window.removeEventListener("resize", updateItemsPerView);
    }, []);

    const slide = (direction: number) => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex(prev => prev + direction);
    };

    // Handle the "jump" for infinite looping after the transition completes
    const handleTransitionEnd = () => {
        setIsTransitioning(false);

        // If we hit the end of the middle+last set or start of the first set, jump to middle
        if (currentIndex >= reviews.length * 2) {
            setCurrentIndex(currentIndex - reviews.length);
        } else if (currentIndex < reviews.length) {
            setCurrentIndex(currentIndex + reviews.length);
        }
    };

    const actualIndex = currentIndex % reviews.length;

    return (
        <section className="py-24 md:py-32 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="max-w-xl mx-auto text-center mb-16 md:mb-24">
                    <span className="text-[10px] uppercase tracking-[0.4em] text-grey/60 mb-4 block">Testimonials</span>
                    <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">The Glow Results</h2>
                    <div className="w-12 h-[1px] bg-blue-accent/30 mx-auto" />
                </div>

                <div className="relative max-w-7xl mx-auto">
                    {/* Navigation Buttons */}
                    <div className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 z-20 hidden lg:block">
                        <motion.button
                            whileHover={{ scale: 1.1, x: -5 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => slide(-1)}
                            className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-foreground/10 flex items-center justify-center bg-white/80 backdrop-blur-md text-foreground hover:bg-foreground hover:text-white transition-all duration-500 soft-shadow"
                        >
                            <ChevronLeft size={24} />
                        </motion.button>
                    </div>

                    <div className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 z-20 hidden lg:block">
                        <motion.button
                            whileHover={{ scale: 1.1, x: 5 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => slide(1)}
                            className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-foreground/10 flex items-center justify-center bg-white/80 backdrop-blur-md text-foreground hover:bg-foreground hover:text-white transition-all duration-500 soft-shadow"
                        >
                            <ChevronRight size={24} />
                        </motion.button>
                    </div>

                    {/* Sliding Track Viewport */}
                    <div className="overflow-visible px-2">
                        <motion.div
                            className="flex"
                            animate={{
                                x: `-${currentIndex * (100 / itemsPerView)}%`
                            }}
                            onAnimationComplete={handleTransitionEnd}
                            transition={{
                                // Snappier, nearly instant transition
                                duration: 0.4,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                        >
                            {extendedReviews.map((review, index) => (
                                <div
                                    key={index}
                                    className="flex-shrink-0 px-2"
                                    style={{
                                        width: `${100 / itemsPerView}%`
                                    }}
                                >
                                    <TestimonialCard {...review} />
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Mobile/Tablet Controls */}
                    <div className="flex justify-center items-center space-x-8 mt-12 md:mt-16 lg:hidden">
                        <button
                            onClick={() => slide(-1)}
                            className="w-12 h-12 rounded-full border border-foreground/10 flex items-center justify-center text-foreground active:scale-95 transition-transform"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <div className="flex space-x-2">
                            {reviews.map((_, i) => (
                                <div
                                    key={i}
                                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${actualIndex === i ? "w-4 bg-blue-accent" : "bg-grey/20"
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={() => slide(1)}
                            className="w-12 h-12 rounded-full bg-foreground text-white flex items-center justify-center active:scale-95 transition-transform"
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    {/* Desktop Progress Dots */}
                    <div className="hidden lg:flex justify-center items-center space-x-4 mt-12">
                        {reviews.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => {
                                    if (isTransitioning) return;
                                    slide(i - actualIndex);
                                }}
                                className="group p-2"
                            >
                                <div className={`rounded-full transition-all duration-300 ease-out ${actualIndex === i ? "w-3 h-3 bg-blue-accent" : "w-1.5 h-1.5 bg-grey/20 group-hover:bg-grey/40"
                                    }`} />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
