import React from "react";
import { sellerProfile, sellerListings } from "./sellerData";
import { Link } from "react-router-dom";

function badgeStyle(level) {
    switch (level) {
        case "Gold": return "bg-yellow-300 text-yellow-900";
        case "Silver": return "bg-gray-400 text-white";
        case "Bronze": return "bg-orange-300 text-orange-900";
        default: return "bg-gray-200 text-gray-600";
    }
    }

    export default function SellerDashboard() {
    const s = sellerProfile;
    return (
        <div className="pt-20 p-6 bg-[#FAF7F2] min-h-screen">
        {/* Profile Summary */}
        <div className="max-w-4xl bg-white rounded-lg shadow p-6 mb-6">
            <div className="flex justify-between items-center">
            <div className="flex space-x-4">
                <img src={s.photo} alt={s.name} className="w-20 h-20 rounded-full object-cover" />
                <div>
                <h1 className="text-2xl font-bold text-[#2D5E5E]">{s.name} – {s.title}</h1>
                <p className="text-gray-600">{s.companyName}</p>
                <p className="text-sm text-gray-500">{s.location}</p>
                </div>
            </div>
            {s.verificationLevel && (
                <span className={`px-4 py-1 rounded-full font-semibold ${badgeStyle(s.verificationLevel)}`}>
                {s.verificationLevel} Verified
                </span>
            )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4 text-sm">
            <div className="bg-[#FAF7F2] p-3 rounded"><p className="font-semibold">Industry</p><p>{s.industry}</p></div>
            <div className="bg-[#FAF7F2] p-3 rounded"><p className="font-semibold">Annual Revenue</p><p>{s.revenue}</p></div>
            <div className="bg-[#FAF7F2] p-3 rounded"><p className="font-semibold">Employees</p><p>{s.employees}</p></div>
            <div className="bg-[#FAF7F2] p-3 rounded"><p className="font-semibold">Exit Type</p><p>{s.exitType}</p></div>
            <div className="bg-[#FAF7F2] p-3 rounded"><p className="font-semibold">Timeline</p><p>{s.timeline}</p></div>
            <div className="bg-[#FAF7F2] p-3 rounded"><p className="font-semibold">Key Metric</p><p>{s.metric}</p></div>
            </div>
        </div>

        {/* Listings Overview */}
        <div className="max-w-4xl">
            <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#2D5E5E]">Active Listings</h2>
            <Link to="/seller/listings" className="text-[#FF7B7B] hover:underline">View All</Link>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
            {sellerListings.map(l => (
                <div key={l.id} className="bg-white shadow rounded-lg p-4 border border-gray-100">
                <h3 className="font-bold text-[#2D5E5E]">{l.title}</h3>
                <p className="text-sm text-gray-600">{l.industry}</p>
                <p className="text-sm">{l.location}</p>
                <p className="text-sm font-semibold mt-2">{l.price}</p>
                <p className="text-sm mt-2">{l.description}</p>
                </div>
            ))}
            </div>
        </div>
        </div>
    );
}
