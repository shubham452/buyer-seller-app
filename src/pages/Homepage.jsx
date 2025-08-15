import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
    return (
        <div className="bg-[#FAF7F2] min-h-screen flex flex-col">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-[#FF7B7B] to-[#ff9b9b] text-white py-24 relative">
            <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-5xl font-extrabold mb-4 leading-tight">
                The Modern Marketplace for Buying & Selling Businesses
            </h1>
            <p className="text-lg mb-8 max-w-3xl mx-auto opacity-90">
                BizMatch takes the stress out of M&A by making connections effortless, 
                secure, and transparent. Whether you're looking to acquire or exit, 
                our platform gives you the tools to succeed.
            </p>
            <div className="flex justify-center space-x-4">
                <Link
                to="/onboard/buyer"
                className="bg-white text-[#2D5E5E] font-semibold px-8 py-4 rounded-lg shadow-lg hover:bg-gray-100 transition"
                >
                I'm a Buyer
                </Link>
                <Link
                to="/onboard/seller"
                className="bg-[#2D5E5E] text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:bg-[#184646] transition"
                >
                I'm a Seller
                </Link>
            </div>
            </div>
        </section>

        {/* Trust Stats */}
        <section className="bg-white py-12">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
                <p className="text-3xl font-bold text-[#2D5E5E]">$500M+</p>
                <p className="text-gray-600">Total Deal Value Facilitated</p>
            </div>
            <div>
                <p className="text-3xl font-bold text-[#2D5E5E]">2,500+</p>
                <p className="text-gray-600">Active Verified Users</p>
            </div>
            <div>
                <p className="text-3xl font-bold text-[#2D5E5E]">95%</p>
                <p className="text-gray-600">Match Success Rate</p>
            </div>
            </div>
        </section>

        {/* How It Works */}
        <section className="max-w-6xl mx-auto px-6 py-16">
            <h2 className="text-3xl font-bold text-center text-[#2D5E5E] mb-12">How BizMatch Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 shadow hover:shadow-lg transition">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">1. Create Your Profile</h3>
                <p className="text-gray-600">Sign up as a buyer or seller & get verified to build trust right from the start.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow hover:shadow-lg transition">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-xl font-semibold mb-2">2. Get Matched</h3>
                <p className="text-gray-600">Our smart algorithms connect you with opportunities that match your criteria.</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow hover:shadow-lg transition">
                <div className="text-4xl mb-4">📈</div>
                <h3 className="text-xl font-semibold mb-2">3. Close with Confidence</h3>
                <p className="text-gray-600">Use our secure tools to negotiate, verify, and finalize your deal efficiently.</p>
            </div>
            </div>
        </section>

        {/* Featured Deals Preview */}
        <section className="bg-white py-16">
            <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-[#2D5E5E] mb-8 text-center">Featured Opportunities</h2>
            <div className="grid md:grid-cols-3 gap-6">
                {[1, 2, 3].map((d) => (
                <div key={d} className="bg-[#FAF7F2] p-6 rounded-lg shadow hover:shadow-lg transition">
                    <h3 className="text-xl font-semibold text-[#2D5E5E] mb-2">Deal Title #{d}</h3>
                    <p className="text-gray-600 text-sm mb-4">
                    Industry • Location • Revenue details for quick scan...
                    </p>
                    <Link to={`/deals/${d}`} className="text-[#FF7B7B] font-medium hover:underline">
                    View Details →
                    </Link>
                </div>
                ))}
            </div>
            <div className="text-center mt-8">
                <Link
                to="/deals"
                className="bg-[#FF7B7B] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#e86b6b] transition"
                >
                Browse All Deals
                </Link>
            </div>
            </div>
        </section>

        {/* Testimonials */}
        <section className="bg-[#FAF7F2] py-16">
            <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-[#2D5E5E] mb-12">Success Stories</h2>
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-600 italic">
                    "BizMatch made the entire process so smooth. I connected with a serious buyer within a week and closed in under 3 months!"
                </p>
                <p className="mt-4 font-semibold text-[#2D5E5E]">— Maria, Coffee Shop Owner</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                <p className="text-gray-600 italic">
                    "As a buyer, I loved how transparent and tailored the matches were. No more wasting time on bad leads."
                </p>
                <p className="mt-4 font-semibold text-[#2D5E5E]">— James, Tech Investor</p>
                </div>
            </div>
            </div>
        </section>

        {/* Final CTA */}
        <section className="bg-[#2D5E5E] text-white py-16 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Next Big Deal?</h2>
            <p className="mb-8 text-lg opacity-90">Join the fastest-growing M&A marketplace today.</p>
            <div className="flex justify-center space-x-4">
            <Link
                to="/onboard/buyer"
                className="bg-white text-[#2D5E5E] px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100 transition"
            >
                Join as Buyer
            </Link>
            <Link
                to="/onboard/seller"
                className="bg-[#FF7B7B] text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-[#e86b6b] transition"
            >
                Join as Seller
            </Link>
            </div>
        </section>
        </div>
    );
}
