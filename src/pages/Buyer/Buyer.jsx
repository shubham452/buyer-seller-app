import React from "react";

// Badge color helper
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

    // Buyer dummy profile data
    const buyerProfileData = {
    photo: "https://via.placeholder.com/150",
    name: "Sarah Lee",
    title: "Principal Investor",
    companyName: "Peak Horizon Capital",
    location: "San Francisco, CA",
    verificationLevel: "Silver",
    dealSize: "$5M - $20M",
    acqExperience: "8 successful acquisitions",
    industry: "Healthcare, SaaS, and E-commerce",
    timeline: "Ready to close in 90 days",
    financing: "Cash + institutional backing",
    responseRate: "Responds within 2 hours",
    prevRoles: "Investment Manager at Summit Partners",
    education: "MBA, Stanford Graduate School of Business",
    licenses: "CFA Charterholder",
    strategy: "Long-term hold strategy with operational improvements",
    valueProp: "Capital infusion, strategic partnerships, operational excellence",
    growthStrategy: "Organic + targeted bolt-on acquisitions",
    communicationStyle: "Collaborative",
    values: "Integrity, sustainable growth, people-first",
    documents: [
        { label: "Proof of Funds", url: "https://example.com/proof.pdf" },
        { label: "Reference Letters", url: "https://example.com/refs.pdf" },
    ],
    };

    export default function Buyer() {
    const d = buyerProfileData;
    return (
        <div className="min-h-screen bg-[#FAF7F2] py-10 flex justify-center">
        <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-6 space-y-6">

            {/* Header */}
            <div className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center space-x-4">
                {d.photo && <img src={d.photo} alt={d.name} className="w-20 h-20 rounded-full object-cover" />}
                <div>
                <h1 className="text-2xl font-bold text-[#2D5E5E]">
                    {d.name} – {d.title}
                </h1>
                <p className="text-gray-600">{d.companyName}</p>
                <p className="text-sm text-gray-500">{d.location}</p>
                </div>
            </div>
            {d.verificationLevel && (
                <span className={`px-4 py-1 rounded-full font-semibold ${badgeStyle(d.verificationLevel)}`}>
                {d.verificationLevel} Verified
                </span>
            )}
            </div>

            {/* Key Metrics */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E] mb-2">Key Metrics</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div className="p-3 bg-[#FAF7F2] rounded"><p className="font-semibold">Deal Size</p><p>{d.dealSize}</p></div>
                <div className="p-3 bg-[#FAF7F2] rounded"><p className="font-semibold">Experience</p><p>{d.acqExperience}</p></div>
                <div className="p-3 bg-[#FAF7F2] rounded"><p className="font-semibold">Industry</p><p>{d.industry}</p></div>
                <div className="p-3 bg-[#FAF7F2] rounded"><p className="font-semibold">Timeline</p><p>{d.timeline}</p></div>
                <div className="p-3 bg-[#FAF7F2] rounded"><p className="font-semibold">Financing</p><p>{d.financing}</p></div>
                <div className="p-3 bg-[#FAF7F2] rounded"><p className="font-semibold">Response Rate</p><p>{d.responseRate}</p></div>
            </div>
            </section>

            {/* Background */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E]">Professional Background</h2>
            <ul className="list-disc list-inside text-sm space-y-1">
                <li>Previous Roles: {d.prevRoles}</li>
                <li>Education: {d.education}</li>
                <li>Licenses: {d.licenses}</li>
            </ul>
            </section>

            {/* Strategy */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E]">Strategy & Value</h2>
            <p className="text-sm"><b>Strategic Intent:</b> {d.strategy}</p>
            <p className="text-sm"><b>Value Prop:</b> {d.valueProp}</p>
            <p className="text-sm"><b>Growth Strategy:</b> {d.growthStrategy}</p>
            </section>

            {/* Culture */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E]">Cultural Fit</h2>
            <p className="text-sm"><b>Communication Style:</b> {d.communicationStyle}</p>
            <p className="text-sm"><b>Values:</b> {d.values}</p>
            </section>

            {/* Docs */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E]">Uploaded Documents</h2>
            <ul className="list-disc list-inside text-sm text-blue-700">
                {d.documents.map((doc, i) => (
                <li key={i}><a href={doc.url} target="_blank" rel="noreferrer" className="underline">{doc.label}</a></li>
                ))}
            </ul>
            </section>
        </div>
        </div>
    );
}
