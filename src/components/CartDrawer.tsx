"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

const CartDrawer = () => {
    const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
    const [isCheckingOut, setIsCheckingOut] = React.useState(false);
    const [isSuccess, setIsSuccess] = React.useState(false);

    const handleCheckout = () => {
        setIsCheckingOut(true);
        // Simulate checkout process
        setTimeout(() => {
            setIsCheckingOut(false);
            setIsSuccess(true);
            setTimeout(() => {
                setIsSuccess(false);
                clearCart();
                setIsCartOpen(false);
            }, 3000);
        }, 2000);
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-8 border-b border-foreground/5 flex items-center justify-between">
                            <h2 className="text-2xl font-serif">Your Bag</h2>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="p-2 hover:bg-beige transition-colors rounded-full"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-grow overflow-y-auto no-scrollbar p-8">
                            {isSuccess ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="h-full flex flex-col items-center justify-center text-center"
                                >
                                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-6">
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </div>
                                    <h3 className="text-2xl font-serif mb-2">Order Confirmed</h3>
                                    <p className="text-grey font-light">Thank you for your purchase. Your glow is on the way!</p>
                                </motion.div>
                            ) : cartItems.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center">
                                    <ShoppingBag size={48} className="text-grey/20 mb-6" />
                                    <p className="text-grey font-light mb-8">Your bag is empty</p>
                                    <button
                                        onClick={() => setIsCartOpen(false)}
                                        className="text-[10px] uppercase tracking-widest font-bold border-b border-foreground pb-1"
                                    >
                                        Continue Shopping
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-8">
                                    {cartItems.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex gap-4"
                                        >
                                            <div className="w-24 h-24 bg-beige rounded-2xl overflow-hidden flex-shrink-0">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-grow">
                                                <div className="flex justify-between mb-1">
                                                    <h4 className="text-sm font-medium tracking-tight">{item.name}</h4>
                                                    <button onClick={() => removeFromCart(item.id)} className="text-grey/40 hover:text-red-500 transition-colors">
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                                <p className="text-blue-accent text-sm font-semibold mb-3">{item.price}</p>
                                                <div className="flex items-center space-x-4">
                                                    <div className="flex items-center border border-foreground/10 rounded-full px-3 py-1">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            className="text-grey/60 hover:text-foreground"
                                                        >
                                                            <Minus size={14} />
                                                        </button>
                                                        <span className="mx-3 text-xs w-4 text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            className="text-grey/60 hover:text-foreground"
                                                        >
                                                            <Plus size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {!isSuccess && cartItems.length > 0 && (
                            <div className="p-8 border-t border-foreground/5 space-y-6">
                                <div className="flex justify-between items-end">
                                    <span className="text-grey text-sm font-light">Subtotal</span>
                                    <span className="text-2xl font-serif text-blue-accent">${cartTotal.toFixed(2)}</span>
                                </div>
                                <button
                                    onClick={handleCheckout}
                                    disabled={isCheckingOut}
                                    className="w-full bg-foreground text-white py-5 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold flex items-center justify-center space-x-3 hover:bg-foreground/90 transition-all disabled:opacity-50"
                                >
                                    {isCheckingOut ? (
                                        <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <span>Proceed to Checkout</span>
                                            <ArrowRight size={16} />
                                        </>
                                    )}
                                </button>
                                <p className="text-[10px] text-center text-grey/60 italic">
                                    Free shipping on all orders over $100.
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
