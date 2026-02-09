export default function Ads({ type }) {
    if (type === "banner") {
        return (
            <div className="my-8 w-full rounded-xl overflow-hidden shadow-sm">
                <div className="w-full h-32 md:h-48 relative bg-gray-900">
                    {/* Placeholder for Banner Ad */}
                    <img
                        src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=1200&q=80"
                        alt="Sale Banner"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                        <span className="bg-black/50 px-2 py-1 text-[10px] rounded mb-2">ADVERTISEMENT</span>
                        <h3 className="text-2xl md:text-3xl font-bold">Big Saving Days</h3>
                        <p className="text-sm md:text-base">Up to 80% Off on Electronics</p>
                    </div>
                </div>
            </div>
        );
    }

    // Sticky right side ad content
    return (
        <div className="rounded-xl shadow-lg border border-gray-100 overflow-hidden sticky top-24">
            <div className="relative h-[400px]">
                <img
                    src="https://images.unsplash.com/photo-1556906781-9a412961d289?auto=format&fit=crop&w=400&q=80"
                    alt="Vertical Ad"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 text-white text-center">
                    <span className="text-[10px] absolute top-2 right-2 bg-black/30 px-1 rounded">Ad</span>
                    <p className="font-bold text-lg mb-2">New Season Arrivals</p>
                    <button className="bg-white text-gray-900 font-bold py-2 rounded-lg text-sm hover:bg-gray-100 transition-colors">
                        Shop Now
                    </button>
                </div>
            </div>
        </div>
    );
}
