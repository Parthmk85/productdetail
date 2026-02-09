"use client";
import { relatedProducts } from "@/data/product";
import { motion } from "framer-motion";

export default function RelatedProducts() {
    return (
        <div className="mb-10">
            <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">Similar Products</h2>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ staggerChildren: 0.1 }}
                className="flex overflow-x-auto gap-4 pb-4 md:gap-6 -mx-4 px-4 md:mx-0 md:px-0 scrollbar-hide snap-x"
            >
                {relatedProducts.map((p, i) => (
                    <motion.div
                        key={p.id}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="min-w-[160px] md:min-w-[200px] bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow p-3 snap-start"
                    >
                        <div className="relative aspect-square mb-3 bg-gray-50 rounded-lg overflow-hidden">
                            <motion.img
                                whileHover={{ scale: 1.1 }}
                                transition={{ duration: 0.3 }}
                                src={p.image}
                                alt={p.title}
                                className="w-full h-full object-contain mix-blend-multiply"
                            />
                        </div>
                        <h3 className="font-medium text-gray-800 text-sm md:text-base line-clamp-2 h-10 md:h-12 mb-1">{p.title}</h3>
                        <p className="font-bold text-gray-900">₹{p.price.toLocaleString()}</p>
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            className="w-full mt-3 py-2 border border-blue-600 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-50 transition-colors"
                        >
                            View
                        </motion.button>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
