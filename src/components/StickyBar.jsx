"use client";
import { product } from "@/data/product";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

export default function StickyBar() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show when scrolled past 600px
            setIsVisible(window.scrollY > 600);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleBuyNow = () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.8 }
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    exit={{ y: 100 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] p-3 z-40 flex items-center justify-between gap-3 safe-area-pb"
                >
                    <div className="flex flex-col">
                        <span className="text-gray-500 text-xs line-through">₹{product.originalPrice}</span>
                        <span className="text-xl font-bold text-gray-900">₹{product.price}</span>
                    </div>
                    <div className="flex gap-2 flex-1">
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            className="flex-1 bg-yellow-400 text-gray-900 font-bold py-3 rounded-lg text-sm shadow-sm"
                        >
                            Add to Cart
                        </motion.button>
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={handleBuyNow}
                            className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-lg text-sm shadow-sm"
                        >
                            Buy Now
                        </motion.button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
