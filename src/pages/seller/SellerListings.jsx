import React from "react";
import { sellerListings } from "./sellerData";

export default function SellerListings() {
    return (
        <div className="p-6 bg-[#FAF7F2] min-h-screen">
        <h1 className="text-2xl font-bold text-[#2D5E5E] mb-6">All Seller Listings</h1>
        <div className="grid md:grid-cols-2 gap-6">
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
    );
}
