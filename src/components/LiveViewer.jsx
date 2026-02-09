"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LiveViewer() {
    const [viewers, setViewers] = useState(24);

    useEffect(() => {
        // Randomly fluctuate viewer count to simulate real-time activity
        const interval = setInterval(() => {
            setViewers((prev) => {
                const change = Math.floor(Math.random() * 5) - 2; // Random change between -2 and +2
                return Math.max(12, Math.min(95, prev + change));
            });
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex items-center gap-2 mb-3">
            <span className="relative flex h-3 w-3">
                <motion.span
                    animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"
                />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <AnimatePresence mode="wait">
                <motion.p
                    key={viewers}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="text-sm font-semibold text-red-500"
                >
                    {viewers} people are viewing this right now
                </motion.p>
            </AnimatePresence>
        </div>
    );
}
