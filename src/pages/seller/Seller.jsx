import React from "react";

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

    const sellerProfileData = {
    photo: "https://via.placeholder.com/150",
    name: "David Kim",
    title: "Owner & Founder",
    companyName: "FreshBrew Coffee Roasters",
    location: "Austin, TX",
    verificationLevel: "Bronze",
    industry: "Food & Beverage",
    revenue: "$4.2M annually",
    employees: "25",
    revenueModel: "B2C retail & wholesale",
    special: "Award-winning specialty coffee blends",
    exitType: "Complete acquisition",
    timeline: "Ready to engage immediately",
    valueProp: "Strong brand presence with loyal customer base",
    metric: "90% customer retention rate",
    compliment: "\"Best coffee I've had in my life\" – Weekly regular",
    documents: [
        { label: "Last 3 Years P&L", url: "https://example.com/pnl.pdf" },
        { label: "Tax Returns", url: "https://example.com/tax.pdf" },
        { label: "Key Supplier Contracts", url: "https://example.com/contracts.pdf" },
    ],
    };

    export default function Seller() {
    const s = sellerProfileData;
    return (
        <div className="min-h-screen bg-[#FAF7F2] py-10 flex justify-center">
        <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-6 space-y-6">

            {/* Header */}
            <div className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center space-x-4">
                {s.photo && <img src={s.photo} alt={s.name} className="w-20 h-20 rounded-full object-cover" />}
                <div>
                <h1 className="text-2xl font-bold text-[#2D5E5E]">
                    {s.name} – {s.title}
                </h1>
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

            {/* Business Snapshot */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E]">Business Snapshot</h2>
            <p><b>Industry:</b> {s.industry}</p>
            <p><b>Annual Revenue:</b> {s.revenue}</p>
            <p><b>Employees:</b> {s.employees}</p>
            <p><b>Revenue Model:</b> {s.revenueModel}</p>
            <p><b>Specialty:</b> {s.special}</p>
            </section>

            {/* Deal Info */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E]">Deal Preferences</h2>
            <p><b>Exit Type:</b> {s.exitType}</p>
            <p><b>Timeline:</b> {s.timeline}</p>
            <p><b>Value Proposition:</b> {s.valueProp}</p>
            <p><b>Key Metric:</b> {s.metric}</p>
            <p><b>Best Compliment:</b> {s.compliment}</p>
            </section>

            {/* Docs */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E]">Uploaded Documents</h2>
            <ul className="list-disc list-inside text-sm text-blue-700">
                {s.documents.map((doc, i) => (
                <li key={i}><a href={doc.url} target="_blank" rel="noreferrer" className="underline">{doc.label}</a></li>
                ))}
            </ul>
            </section>
        </div>
        </div>
    );
}
