export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12 mt-12 mb-16 md:mb-0">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                    <h4 className="text-white font-bold mb-4">About Us</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white">Our Story</a></li>
                        <li><a href="#" className="hover:text-white">Careers</a></li>
                        <li><a href="#" className="hover:text-white">Press</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Help</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white">Payments</a></li>
                        <li><a href="#" className="hover:text-white">Shipping</a></li>
                        <li><a href="#" className="hover:text-white">Cancellation & Returns</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Policy</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white">Return Policy</a></li>
                        <li><a href="#" className="hover:text-white">Terms of Use</a></li>
                        <li><a href="#" className="hover:text-white">Security</a></li>
                        <li><a href="#" className="hover:text-white">Privacy</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold mb-4">Social</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-white">Facebook</a></li>
                        <li><a href="#" className="hover:text-white">Twitter</a></li>
                        <li><a href="#" className="hover:text-white">YouTube</a></li>
                        <li><a href="#" className="hover:text-white">Instagram</a></li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-800 text-center text-xs">
                <p>© 2024 Antigravity Store. All rights reserved.</p>
            </div>
        </footer>
    );
}
