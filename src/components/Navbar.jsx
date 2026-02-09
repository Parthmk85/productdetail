"use client";
import { useState, useEffect } from "react";
import { product } from "@/data/product";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [showProductTitle, setShowProductTitle] = useState(false);
    const [cartCount, setCartCount] = useState(2);

    // Listen for custom event 'addToCart' to update count/animate
    useEffect(() => {
        const handleCartUpdate = () => setCartCount(c => c + 1);
        const handleScroll = () => setShowProductTitle(window.scrollY > 400);

        window.addEventListener("addToCart", handleCartUpdate);
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("addToCart", handleCartUpdate);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 mb-6 transition-all">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between relative overflow-hidden">

                {/* Logo or Product Title Morph */}
                <div className="flex items-center gap-2">
                    <AnimatePresence mode="wait">
                        {showProductTitle ? (
                            <motion.div
                                key="title"
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -20, opacity: 0 }}
                                className="flex flex-col md:flex-row md:items-center md:gap-3"
                            >
                                <div className="w-8 h-8 rounded overflow-hidden border border-gray-200">
                                    <img src={product.gallery[0]} alt="Mini" className="object-contain w-full h-full" />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-800 text-sm md:text-base line-clamp-1 max-w-[200px]">{product.title}</p>
                                    <p className="text-xs text-green-600 font-bold md:hidden">₹{product.price}</p>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="logo"
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: 20, opacity: 0 }}
                                className="flex items-center gap-2"
                            >
                                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">A</div>
                                <span className="text-xl font-bold tracking-tight text-gray-900">Antigravity<span className="text-blue-600">Store</span></span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Search Bar (Hidden when title shows on small screens to save space) */}
                {!showProductTitle && (
                    <motion.div className="hidden md:flex flex-1 max-w-md mx-8">
                        <div className="relative w-full">
                            <input
                                type="text"
                                placeholder="Search for products..."
                                className="w-full bg-gray-100 border-none rounded-full py-2 px-4 focus:ring-2 focus:ring-blue-500 outline-none text-sm transition-shadow"
                            />
                            <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-1 rounded-full shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-gray-500">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                </svg>
                            </button>
                        </div>
                    </motion.div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button className="text-gray-600 hover:text-blue-600 font-medium text-sm hidden sm:block">Login</button>
                    <button className="relative p-2" id="cart-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-700">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                        </svg>
                        <motion.span
                            key={cartCount}
                            initial={{ scale: 0.5 }}
                            animate={{ scale: 1.2 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                            onAnimationComplete={() => {
                                // Reset scale hack if needed or leave as is since key changes
                            }}
                            className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
                        >
                            {cartCount}
                        </motion.span>
                    </button>
                </div>
            </div>
        </nav>
    );
}
