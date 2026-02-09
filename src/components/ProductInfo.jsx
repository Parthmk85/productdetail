"use client";
import { useState } from "react";
import { product } from "@/data/product";
import LiveViewer from "./LiveViewer";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function ProductInfo() {
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
    const [quantity, setQuantity] = useState(1);
    const [pincode, setPincode] = useState("");
    const [deliveryStatus, setDeliveryStatus] = useState(null);
    const [flyImage, setFlyImage] = useState(null);

    const checkDelivery = () => {
        if (pincode.length === 6) {
            setDeliveryStatus("Available by Tomorrow, 5 PM");
        } else {
            setDeliveryStatus("Please enter a valid 6-digit pincode");
        }
    };

    const handleAddToCart = (e) => {
        // Dispatch custom event for Navbar cart count update
        window.dispatchEvent(new Event('addToCart'));

        // Trigger Fly Animation logic
        // We create a temporary duplicate image at the button's position
        const rect = e.currentTarget.getBoundingClientRect();
        setFlyImage({
            x: rect.left + rect.width / 2,
            y: rect.top,
            id: Date.now()
        });

        // Reset fly image after animation
        setTimeout(() => setFlyImage(null), 1000);
    };

    const handleBuyNow = () => {
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 }
        });
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-6 relative"
        >
            {/* Flying Image for AddToCart */}
            <AnimatePresence>
                {flyImage && (
                    <motion.img
                        key={flyImage.id}
                        src={product.gallery[0]}
                        initial={{
                            position: "fixed",
                            left: flyImage.x,
                            top: flyImage.y,
                            width: 50,
                            height: 50,
                            opacity: 1,
                            zIndex: 100,
                            borderRadius: "50%"
                        }}
                        animate={{
                            left: "90%", // Assuming cart is top right
                            top: "5%",
                            scale: 0.2,
                            opacity: 0
                        }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="pointer-events-none shadow-xl border-2 border-white"
                    />
                )}
            </AnimatePresence>

            {/* Title & Rating */}
            <motion.div variants={item}>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{product.title}</h1>
                <div className="flex items-center gap-2 mt-2">
                    <div className="flex text-yellow-500 text-lg">
                        {"★".repeat(Math.floor(product.rating))}
                        {"☆".repeat(5 - Math.floor(product.rating))}
                    </div>
                    <span className="text-blue-600 font-medium hover:underline cursor-pointer">
                        {product.rating} ({product.reviewCount.toLocaleString()} reviews)
                    </span>
                </div>
            </motion.div>

            {/* Price & Live Viewer */}
            <motion.div variants={item}>
                <LiveViewer />
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="flex items-end gap-3">
                        <span className="text-4xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                        <span className="text-lg text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                        <span className="text-green-600 font-bold text-lg">{product.discount}% OFF</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Inclusive of all taxes</p>
                </div>
            </motion.div>

            {/* Description */}
            <motion.p variants={item} className="text-gray-600 leading-relaxed">{product.description}</motion.p>

            {/* Selectors */}
            <motion.div variants={item} className="space-y-4">
                {/* Colors */}
                <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Color: <span className="text-gray-900 font-medium">{selectedColor.name}</span></h3>
                    <div className="flex gap-3">
                        {product.colors.map((color) => (
                            <button
                                key={color.name}
                                onClick={() => setSelectedColor(color)}
                                className={`w-10 h-10 rounded-full border-2 ring-1 ring-transparent transition-all ${selectedColor.name === color.name ? "border-white ring-blue-600 scale-110 shadow-lg" : "border-gray-200 hover:scale-105"
                                    } ${color.class}`}
                                title={color.name}
                            />
                        ))}
                    </div>
                </div>

                {/* Sizes */}
                <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Size</h3>
                    <div className="flex flex-wrap gap-2">
                        {product.sizes.map((size) => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`px-4 py-2 rounded-lg border font-medium transition-all ${selectedSize === size
                                        ? "bg-blue-600 text-white border-blue-600 shadow-md"
                                        : "bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:text-blue-600"
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Quantity */}
                <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Quantity</h3>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-lg font-bold active:scale-90 transition-transform"
                        >-</button>
                        <span className="w-8 text-center font-medium">{quantity}</span>
                        <button
                            onClick={() => setQuantity(Math.min(10, quantity + 1))}
                            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-lg font-bold active:scale-90 transition-transform"
                        >+</button>
                    </div>
                </div>
            </motion.div>

            {/* Delivery Check */}
            <motion.div variants={item}>
                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <input
                        type="text"
                        placeholder="Enter Pincode"
                        maxLength={6}
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                        className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none w-full sm:w-48"
                    />
                    <button
                        onClick={checkDelivery}
                        className="text-blue-600 font-semibold px-4 py-2 hover:bg-blue-50 rounded-lg transition-colors active:scale-95"
                    >
                        Check
                    </button>
                </div>
                {deliveryStatus && (
                    <p className={`text-sm ${deliveryStatus.includes("Available") ? "text-green-600" : "text-red-500"}`}>
                        {deliveryStatus}
                    </p>
                )}
            </motion.div>

            {/* Desktop Buttons */}
            <motion.div variants={item} className="hidden md:flex gap-4 pt-4">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAddToCart}
                    className="flex-1 bg-yellow-400 text-gray-900 font-bold py-3.5 rounded-xl shadow-lg shadow-yellow-200/50"
                >
                    Add to Cart
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleBuyNow}
                    className="flex-1 bg-orange-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-200/50"
                >
                    Buy Now
                </motion.button>
            </motion.div>
        </motion.div>
    );
}
