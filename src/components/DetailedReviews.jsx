"use client";
import { reviewsSummary } from "@/data/reviewsSummary";
import { motion } from "framer-motion";

export default function DetailedReviews() {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                {/* Left Column: Ratings Breakdown */}
                <div className="lg:col-span-4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Customer reviews</h2>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="flex text-yellow-500 text-lg">
                            {"★".repeat(Math.floor(reviewsSummary.rating))}
                            {"☆".repeat(5 - Math.floor(reviewsSummary.rating))}
                        </div>
                        <span className="text-lg font-medium text-gray-800">{reviewsSummary.rating} out of 5</span>
                    </div>
                    <p className="text-gray-500 text-sm mb-6">{reviewsSummary.totalRatings} global ratings</p>

                    <div className="space-y-3">
                        {reviewsSummary.distribution.map((item) => (
                            <div key={item.star} className="flex items-center gap-3 text-sm">
                                <span className="text-blue-600 font-medium w-12 hover:underline cursor-pointer">{item.star} star</span>
                                <div className="flex-1 h-5 bg-gray-100 rounded-sm overflow-hidden border border-gray-200">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${item.percent}%` }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        className="h-full bg-yellow-400 rounded-sm"
                                    />
                                </div>
                                <span className="text-blue-600 font-medium w-8 text-right hover:underline cursor-pointer">{item.percent}%</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 border-t border-gray-200 pt-6">
                        <h3 className="font-bold text-lg mb-2">Review this product</h3>
                        <p className="text-sm text-gray-600 mb-4">Share your thoughts with other customers</p>
                        <button className="w-full py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                            Write a product review
                        </button>
                    </div>
                </div>

                {/* Right Column: AI Summary & Features */}
                <div className="lg:col-span-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Customers say</h3>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4">
                        {reviewsSummary.summaryText}
                    </p>
                    <p className="text-xs text-gray-400 mb-6 font-medium flex items-center gap-1">
                        <span className="bg-gray-200 text-gray-600 px-1 rounded text-[10px] font-bold">AI</span> Generated from the text of customer reviews
                    </p>

                    <h4 className="font-bold text-gray-900 mb-3">Select to learn more</h4>
                    <div className="flex flex-wrap gap-2 mb-8">
                        {reviewsSummary.features.map((feature, i) => (
                            <button
                                key={i}
                                className={`px-3 py-1.5 rounded-full border text-sm flex items-center gap-1.5 transition-colors ${feature.positive
                                        ? "border-gray-300 bg-white text-gray-700 hover:bg-green-50 hover:border-green-300"
                                        : "border-gray-300 bg-white text-gray-700 hover:bg-red-50 hover:border-red-300"
                                    }`}
                            >
                                {feature.positive ? (
                                    <span className="text-green-600 font-bold">✓</span>
                                ) : (
                                    <span className="text-gray-400 font-bold text-xs">−</span>
                                )}
                                {feature.name}
                                <span className="text-gray-400 text-xs">({feature.count})</span>
                            </button>
                        ))}
                    </div>

                    <h4 className="font-bold text-gray-900 mb-4">Reviews with images</h4>
                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                        {reviewsSummary.images.map((img, i) => (
                            <div key={i} className="min-w-[120px] h-[120px] rounded-lg overflow-hidden border border-gray-200 cursor-pointer hover:opacity-90 active:scale-95 transition-all">
                                <img src={img} alt="User review" className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
