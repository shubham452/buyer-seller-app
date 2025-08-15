import React from "react";
import { buyerProfile, buyerListings } from "./buyerData";
import { Link } from "react-router-dom";

function badgeStyle(level) {
    switch (level) {
        case "Gold":
        return "bg-yellow-300 text-yellow-900";
        case "Silver":
        return "bg-gray-400 text-white";
        case "Bronze":
        return "bg-orange-300 text-orange-900";
        default:
        return "bg-gray-200 text-gray-600";
    }
    }

    export default function BuyerDashboard() {
    const p = buyerProfile;

    return (
        <div className="pt-20 p-6 bg-[#FAF7F2] min-h-screen">
        {/* Profile Summary */}
        <div className="max-w-4xl bg-white rounded-lg shadow p-6 mb-6">
            <div className="flex justify-between items-center">
            <div className="flex space-x-4">
                <img
                src={p.photo}
                alt={p.name}
                className="w-20 h-20 rounded-full object-cover"
                />
                <div>
                <h1 className="text-2xl font-bold text-[#2D5E5E]">
                    {p.name} – {p.title}
                </h1>
                <p className="text-gray-600">{p.companyName}</p>
                <p className="text-sm text-gray-500">{p.location}</p>
                </div>
            </div>
            {p.verificationLevel && (
                <span
                className={`px-4 py-1 rounded-full font-semibold ${badgeStyle(
                    p.verificationLevel
                )}`}
                >
                {p.verificationLevel} Verified
                </span>
            )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4 text-sm">
            <div className="bg-[#FAF7F2] p-3 rounded">
                <p className="font-semibold">Deal Size</p>
                <p>{p.dealSize}</p>
            </div>
            <div className="bg-[#FAF7F2] p-3 rounded">
                <p className="font-semibold">Experience</p>
                <p>{p.acqExperience}</p>
            </div>
            <div className="bg-[#FAF7F2] p-3 rounded">
                <p className="font-semibold">Industry</p>
                <p>{p.industry}</p>
            </div>
            <div className="bg-[#FAF7F2] p-3 rounded">
                <p className="font-semibold">Timeline</p>
                <p>{p.timeline}</p>
            </div>
            <div className="bg-[#FAF7F2] p-3 rounded">
                <p className="font-semibold">Financing</p>
                <p>{p.financing}</p>
            </div>
            <div className="bg-[#FAF7F2] p-3 rounded">
                <p className="font-semibold">Response Rate</p>
                <p>{p.responseRate}</p>
            </div>
            </div>
        </div>

        {/* Recent Listings */}
        <div className="max-w-4xl">
            <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-[#2D5E5E]">
                Recent Listings
            </h2>
            <Link
                to="/buyer/listings"
                className="text-[#FF7B7B] hover:underline"
            >
                View All
            </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
            {buyerListings.slice(0, 3).map((listing) => (
                <div
                key={listing.id}
                className="bg-white shadow rounded-lg p-4 border border-gray-100"
                >
                <h3 className="font-bold text-[#2D5E5E]">{listing.title}</h3>
                <p className="text-sm text-gray-600">{listing.industry}</p>
                <p className="text-sm">{listing.location}</p>
                <p className="text-sm font-semibold mt-2">{listing.price}</p>
                <p className="text-xs text-gray-500">{listing.revenue} revenue</p>
                <p className="text-sm mt-2">{listing.description}</p>
                </div>
            ))}
            </div>
        </div>
        </div>
    );
}
