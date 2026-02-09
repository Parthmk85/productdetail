"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const recentSales = [
    { name: "Rahul", city: "Mumbai", item: "Noise ColorFit Pro 4" },
    { name: "Sita", city: "Delhi", item: "Noise ColorFit Pro 4" },
    { name: "Amit", city: "Bangalore", item: "Noise ColorFit Pro 4" },
    { name: "Sneha", city: "Pune", item: "Noise ColorFit Pro 4" },
    { name: "Vikram", city: "Chennai", item: "Noise ColorFit Pro 4" }
];

export default function RecentSalesPopup() {
    const [sale, setSale] = useState(null);

    useEffect(() => {
        const showSale = () => {
            const randomSale = recentSales[Math.floor(Math.random() * recentSales.length)];
            setSale(randomSale);

            // Hide after 5 seconds
            setTimeout(() => setSale(null), 5000);
        };

        // Initial delay
        const timeout1 = setTimeout(showSale, 10000); // Start after 10s

        // Repeat every 30s
        const interval = setInterval(showSale, 30000);

        return () => {
            clearTimeout(timeout1);
            clearInterval(interval);
        };
    }, []);

    return (
        <AnimatePresence>
            {sale && (
                <motion.div
                    initial={{ x: -300, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -300, opacity: 0 }}
                    className="fixed bottom-20 left-4 md:bottom-4 md:left-4 bg-white p-3 rounded-lg shadow-lg border border-gray-100 flex items-center gap-3 z-50 max-w-[280px]"
                >
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500">Just purchased by</p>
                        <p className="text-sm font-bold text-gray-800">{sale.name} from {sale.city}</p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
