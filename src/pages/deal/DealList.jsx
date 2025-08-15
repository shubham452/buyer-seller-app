import React from "react";
import { Link } from "react-router-dom";

// Sample dummy deals data
const deals = [
    {
        id: 101,
        title: "Healthcare SaaS Acquisition",
        industry: "Healthcare Software",
        price: "$15M",
        revenue: "$8M",
        location: "Boston, MA",
        description: "Profitable SaaS platform serving 200+ hospitals. Expanding internationally.",
    },
    {
        id: 102,
        title: "Organic Foods E-commerce",
        industry: "E-commerce",
        price: "$9M",
        revenue: "$5M",
        location: "Austin, TX",
        description: "Rapidly growing direct-to-consumer organic brand with subscription revenue.",
    },
    {
        id: 103,
        title: "AI-driven CRM Software",
        industry: "Technology",
        price: "$20M",
        revenue: "$12M",
        location: "Remote / Global",
        description: "Enterprise AI-CRM software with 95% client retention among Fortune 500 users.",
    },
    ];

    export default function DealList() {
    return (
        <div className="min-h-screen bg-[#FAF7F2] p-6">
        <h1 className="text-3xl font-bold text-[#2D5E5E] mb-6">Available Deals</h1>
        <div className="grid md:grid-cols-3 gap-6">
            {deals.map((deal) => (
            <div key={deal.id} className="bg-white p-5 rounded-lg shadow border border-gray-100">
                <h2 className="text-xl font-semibold text-[#2D5E5E]">{deal.title}</h2>
                <p className="text-sm text-gray-600">{deal.industry} • {deal.location}</p>
                <p className="font-semibold mt-2 text-[#FF7B7B]">{deal.price}</p>
                <p className="text-xs text-gray-500">{deal.revenue} revenue</p>
                <p className="mt-3 text-gray-700 text-sm line-clamp-3">{deal.description}</p>
                <Link 
                to={`/deals/${deal.id}`} 
                className="inline-block mt-4 text-[#2D5E5E] font-medium hover:underline"
                >
                View Details →
                </Link>
            </div>
            ))}
        </div>
        </div>
    );
}
