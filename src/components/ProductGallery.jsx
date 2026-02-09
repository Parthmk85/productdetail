"use client";
import { useState } from "react";
import { product } from "@/data/product";
import { motion, AnimatePresence } from "framer-motion";

export default function ProductGallery() {
    const [selectedImage, setSelectedImage] = useState(product.gallery[0]);
    const [isLiked, setIsLiked] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const handleMouseMove = (e) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;
        setMousePosition({ x, y });
    };

    return (
        <div className="flex flex-col gap-4 sticky top-4 h-fit">

            {/* Main Image with Magnifier */}
            <div
                className="w-full h-[500px] border border-gray-100 bg-white rounded-2xl p-4 flex items-center justify-center relative group overflow-hidden cursor-crosshair"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                onMouseMove={handleMouseMove}
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedImage}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-full h-full flex items-center justify-center relative overflow-hidden"
                    >
                        <img
                            src={selectedImage}
                            alt="Main Product"
                            className="w-full h-full object-contain transition-opacity duration-300"
                            style={{
                                transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                                transform: isHovering ? "scale(2)" : "scale(1)",
                                transition: isHovering ? "none" : "transform 0.2s ease-out"
                            }}
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Wishlist Button with Heart Blast */}
                <motion.button
                    onClick={() => setIsLiked(!isLiked)}
                    whileTap={{ scale: 0.8 }}
                    className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md z-10"
                >
                    {isLiked ? (
                        <motion.svg
                            initial={{ scale: 0 }}
                            animate={{ scale: [0, 1.5, 1] }}
                            transition={{ duration: 0.4 }}
                            xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-red-500">
                            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                        </motion.svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-500 hover:text-red-500 transition-colors">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                        </svg>
                    )}

                    {/* Heart Particles Blast */}
                    <AnimatePresence>
                        {isLiked && (
                            <>
                                {[...Array(6)].map((_, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ opacity: 1, x: 0, y: 0, scale: 0.5 }}
                                        animate={{
                                            opacity: 0,
                                            x: Math.cos(i * 60 * (Math.PI / 180)) * 30,
                                            y: Math.sin(i * 60 * (Math.PI / 180)) * 30,
                                            scale: 0
                                        }}
                                        transition={{ duration: 0.6, ease: "easeOut" }}
                                        className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-red-500 -z-10"
                                    />
                                ))}
                            </>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>

            {/* Thumbnails (Moved Below) */}
            <div className="flex overflow-x-auto gap-3 scrollbar-hide justify-center">
                {product.gallery.map((img, index) => (
                    <motion.button
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedImage(img)}
                        className={`flex-shrink-0 w-20 h-20 border-2 rounded-lg overflow-hidden transition-colors ${selectedImage === img ? "border-blue-600" : "border-gray-200 hover:border-blue-400"
                            }`}
                    >
                        <img src={img} alt={`Product ${index}`} className="w-full h-full object-cover" />
                    </motion.button>
                ))}
            </div>

        </div>
    );
}
