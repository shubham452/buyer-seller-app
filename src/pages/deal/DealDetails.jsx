import React from "react";
import { useParams, Link } from "react-router-dom";

// Dummy deals data matching DealList for demo
const deals = [
    {
        id: 101,
        title: "Healthcare SaaS Acquisition",
        industry: "Healthcare Software",
        price: "$15M",
        revenue: "$8M",
        location: "Boston, MA",
        description: "Profitable SaaS platform serving 200+ hospitals. Expanding internationally.",
        overview: "This established healthcare SaaS company has strong market presence...",
        financials: {
        revenueLastYear: "$8M",
        profitMargin: "22%",
        growthRate: "15% YoY",
        },
        operations: "Operates with a lean 50-person team, successful subscription model...",
        clients: "Major hospitals across the U.S. and several international customers.",
        strategicFit: "Ideal for buyers seeking expansion into healthcare SaaS with recurring revenue.",
        contactEmail: "broker@healthsaasexample.com",
    },
    // Additional deals as above...
    ];

    export default function DealDetails() {
    const { id } = useParams();
    const deal = deals.find((d) => d.id.toString() === id);

    if (!deal) {
        return (
        <div className="min-h-screen p-6">
            <h1 className="text-2xl text-[#FF7B7B] font-bold">Deal not found</h1>
            <Link to="/deals" className="text-blue-600 hover:underline mt-4 inline-block">
            Back to Deals
            </Link>
        </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#FAF7F2] p-6 max-w-4xl mx-auto">
        <Link to="/deals" className="text-[#FF7B7B] hover:underline mb-6 block">← Back to Deals</Link>
        
        <h1 className="text-3xl font-bold text-[#2D5E5E] mb-2">{deal.title}</h1>
        <p className="text-gray-600 mb-4">{deal.industry} • {deal.location}</p>

        <section className="mb-6">
            <h2 className="text-xl font-semibold text-[#2D5E5E] mb-2">Deal Summary</h2>
            <p>{deal.description}</p>
            <p className="mt-2 font-semibold text-[#FF7B7B]">Asking Price: {deal.price}</p>
            <p className="text-sm text-gray-500">{deal.revenue} revenue</p>
        </section>

        <section className="mb-6">
            <h2 className="text-xl font-semibold text-[#2D5E5E] mb-2">Overview</h2>
            <p>{deal.overview}</p>
        </section>

        <section className="mb-6">
            <h2 className="text-xl font-semibold text-[#2D5E5E] mb-2">Financials</h2>
            <ul className="list-disc list-inside">
            <li>Last Year Revenue: {deal.financials.revenueLastYear}</li>
            <li>Profit Margin: {deal.financials.profitMargin}</li>
            <li>Growth Rate: {deal.financials.growthRate}</li>
            </ul>
        </section>

        <section className="mb-6">
            <h2 className="text-xl font-semibold text-[#2D5E5E] mb-2">Operations</h2>
            <p>{deal.operations}</p>
        </section>

        <section className="mb-6">
            <h2 className="text-xl font-semibold text-[#2D5E5E] mb-2">Clients</h2>
            <p>{deal.clients}</p>
        </section>

        <section className="mb-6">
            <h2 className="text-xl font-semibold text-[#2D5E5E] mb-2">Strategic Fit</h2>
            <p>{deal.strategicFit}</p>
        </section>

        <section>
            <h2 className="text-xl font-semibold text-[#2D5E5E] mb-2">Contact Information</h2>
            <p>
            Interested buyers can reach out at:{" "}
            <a
                href={`mailto:${deal.contactEmail}`}
                className="text-[#FF7B7B] underline"
            >
                {deal.contactEmail}
            </a>
            </p>
        </section>
        </div>
    );
}
