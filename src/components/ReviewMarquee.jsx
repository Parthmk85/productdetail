"use client";
import { product } from "@/data/product";
import { motion } from "framer-motion";

export default function ReviewMarquee() {
    const reviewsToDisplay = product.reviews;

    return (
        <div className="py-12 bg-gray-50 overflow-hidden relative group">
            <div className="flex items-center justify-between px-8 max-w-7xl mx-auto mb-8">
                <h2 className="text-xl font-bold text-gray-800">Customer Stories</h2>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-md flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                    Write a Review
                </motion.button>
            </div>

            {/* Scrolling Container */}
            <div className="relative w-full overflow-hidden">
                {/* We use specific class for CSS animation */}
                <div className="marquee-container flex w-fit hover:pause-animation">
                    {/* Render 3 sets for smooth loop */}
                    {[...Array(3)].map((_, setIndex) => (
                        <div key={setIndex} className="flex gap-4 px-2">
                            {reviewsToDisplay.map((review, i) => (
                                <div
                                    key={`${setIndex}-${i}`}
                                    className="w-[280px] md:w-[320px] bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between shrink-0 cursor-pointer transition-all hover:scale-105 hover:shadow-lg hover:border-blue-200"
                                >
                                    <div>
                                        <div className="flex text-yellow-500 text-sm mb-2">
                                            {"★".repeat(review.rating)}
                                            {"☆".repeat(5 - review.rating)}
                                        </div>
                                        <p className="text-gray-700 font-medium line-clamp-3 italic">
                                            "{review.comment}"
                                        </p>
                                    </div>
                                    <div className="mt-4 flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center text-xs">
                                            {review.user.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">{review.user}</p>
                                            <p className="text-xs text-gray-400">{review.date}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* CSS for Keyframes and Pause */}
            <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); } /* Move 1/3 since we have 3 sets */
        }
        .marquee-container {
          animation: scroll 40s linear infinite;
        }
        .marquee-container:hover {
          animation-play-state: paused;
        }
      `}</style>

            {/* Gradient Fade for edges */}
            <div className="absolute top-0 left-0 h-full w-8 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none mt-16" />
            <div className="absolute top-0 right-0 h-full w-8 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none mt-16" />
        </div>
    );
}
