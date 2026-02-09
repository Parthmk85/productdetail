"use client";
import { useState } from "react";
import { product } from "@/data/product";

export default function ProductTabs() {
    const [activeTab, setActiveTab] = useState("description");

    const tabs = [
        { id: "description", label: "Description" },
        { id: "specs", label: "Specifications" },
        { id: "reviews", label: `Reviews (${product.reviews.length})` },
    ];

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-24">
            {/* Header */}
            <div className="flex border-b border-gray-100 overflow-x-auto scrollbar-hide">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 py-4 px-6 text-sm md:text-base font-semibold whitespace-nowrap transition-colors relative ${activeTab === tab.id
                                ? "text-blue-600 bg-blue-50/50"
                                : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                            }`}
                    >
                        {tab.label}
                        {activeTab === tab.id && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"></span>
                        )}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="p-6 min-h-[200px]">
                {activeTab === "description" && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        <h3 className="text-lg font-bold text-gray-800">Product Highlights</h3>
                        <p className="text-gray-600 leading-relaxed">{product.description}</p>
                        <ul className="list-disc list-inside text-gray-600 space-y-2 mt-4 ml-2">
                            <li>Stunning AMOLED display ensuring vibrant visuals.</li>
                            <li>Long-lasting battery life for uninterrupted usage.</li>
                            <li>Comprehensive health tracking features including SpO2 and Heart Rate.</li>
                            <li>Seamless connectivity with latest Bluetooth version.</li>
                        </ul>
                    </div>
                )}

                {activeTab === "specs" && (
                    <div className="grid md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        {product.specs.map((spec, idx) => (
                            <div key={idx} className="flex justify-between border-b border-gray-100 py-3">
                                <span className="text-gray-500 font-medium">{spec.label}</span>
                                <span className="text-gray-900 font-semibold">{spec.value}</span>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === "reviews" && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                        {product.reviews.map((review, idx) => (
                            <div key={idx} className="border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                                            {review.user.charAt(0)}
                                        </div>
                                        <span className="font-semibold text-gray-900">{review.user}</span>
                                    </div>
                                    <span className="text-xs text-gray-400">{review.date}</span>
                                </div>
                                <div className="flex text-yellow-500 text-sm mb-2">
                                    {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                                </div>
                                <p className="text-gray-600 text-sm">{review.comment}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
