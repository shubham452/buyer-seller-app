import React from "react";
import { buyerListings } from "./buyerData";

export default function BuyerListings() {
    return (
        <div className="p-6 bg-[#FAF7F2] min-h-screen">
        <h1 className="text-2xl font-bold text-[#2D5E5E] mb-6">All Listings</h1>
        <div className="grid md:grid-cols-3 gap-6">
            {buyerListings.map((listing) => (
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
    );
}
