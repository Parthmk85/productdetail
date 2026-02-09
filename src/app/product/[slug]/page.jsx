import ProductGallery from "@/components/ProductGallery";
import ProductInfo from "@/components/ProductInfo";
import TrustBadges from "@/components/TrustBadges";
import PromoBanners from "@/components/PromoBanners";
import RelatedProducts from "@/components/RelatedProducts";
import Ads from "@/components/Ads";
import ProductTabs from "@/components/ProductTabs";
import StickyBar from "@/components/StickyBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RecentSalesPopup from "@/components/RecentSalesPopup";
import Marquee from "@/components/Marquee";
import ReviewMarquee from "@/components/ReviewMarquee";
import DetailedReviews from "@/components/DetailedReviews";

export default function ProductPage() {
    return (
        <div className="bg-gray-50 min-h-screen font-sans">
            <Marquee />
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Main Product Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
                    {/* Gallery (Left - 5 cols) */}
                    <div className="lg:col-span-5">
                        <ProductGallery />
                    </div>

                    {/* Info (Right - 7 cols) */}
                    <div className="lg:col-span-7">
                        <ProductInfo />
                        <TrustBadges />
                    </div>
                </div>

                {/* Promo Banners */}
                <PromoBanners />

                {/* Ad Banner */}
                <Ads type="banner" />

                {/* Tabs & Sticky Ad Section */}
                <div className="grid lg:grid-cols-12 gap-8 relative items-start mb-12">
                    <div className="lg:col-span-9">
                        <ProductTabs />
                    </div>
                    <div className="hidden lg:block lg:col-span-3">
                        <Ads type="sticky" />
                    </div>
                </div>

                {/* Related Products */}
                <RelatedProducts />

                {/* Review Grid Marquee */}
                <ReviewMarquee />

                {/* Detailed Reviews Analysis */}
                <DetailedReviews />

            </main>

            <Footer />
            <StickyBar />
            <RecentSalesPopup />
        </div>
    );
}
