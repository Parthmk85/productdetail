"use client";
import { motion } from "framer-motion";

export default function Marquee() {
    return (
        <div className="bg-black text-white py-2 overflow-hidden flex whitespace-nowrap relative z-50">
            <motion.div
                className="flex gap-8 text-xs md:text-sm font-bold tracking-widest uppercase"
                animate={{ x: [0, -1000] }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 20
                }}
            >
                {/* Repeating content */}
                {[...Array(10)].map((_, i) => (
                    <span key={i} className="flex items-center gap-8">
                        <span>⚡ Flash Sale Live</span>
                        <span className="text-yellow-400">Extra 10% Off on Prepaid</span>
                        <span>Free Shipping Worldwide</span>
                        <span>★ Best Seller</span>
                    </span>
                ))}
            </motion.div>
        </div>
    );
}
