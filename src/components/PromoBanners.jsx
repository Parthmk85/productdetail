export default function PromoBanners() {
    const promos = [
        {
            title: "HDFC Bank Offer",
            desc: "10% Instant Discount on CC",
            code: "HDFC10",
            bg: "bg-gradient-to-r from-blue-600 to-blue-800"
        },
        {
            title: "Monsoon Sale",
            desc: "Extra ₹500 off on Prepaid",
            code: "MONSOON500",
            bg: "bg-gradient-to-r from-purple-600 to-indigo-800"
        },
        {
            title: "Club Membership",
            desc: "Free Shipping for 1 Year",
            code: "JOIN NOW",
            bg: "bg-gradient-to-r from-orange-400 to-pink-600"
        }
    ];

    return (
        <div className="grid md:grid-cols-3 gap-4 mb-8">
            {promos.map((promo, idx) => (
                <div key={idx} className={`${promo.bg} p-4 rounded-xl text-white shadow-lg relative overflow-hidden group`}>
                    <div className="absolute top-0 right-0 w-20 h-20 bg-white opacity-10 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
                    <h3 className="font-bold text-lg mb-1">{promo.title}</h3>
                    <p className="text-sm opacity-90 mb-3">{promo.desc}</p>
                    <span className="inline-block bg-white/20 px-3 py-1 rounded-md text-xs font-mono tracking-wider border border-white/30 backdrop-blur-sm">
                        {promo.code}
                    </span>
                </div>
            ))}
        </div>
    );
}
