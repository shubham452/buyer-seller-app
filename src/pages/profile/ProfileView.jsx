import React from "react";

// Utility to get badge colors for verification levels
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

    // Dummy data for testing
    const profileData = {
    // Header
    photo: "https://via.placeholder.com/150", // placeholder profile image
    name: "Alex Johnson",
    title: "Managing Partner",
    companyName: "Growth Capital Partners",
    location: "New York, NY",

    // Verification
    verificationLevel: "Gold", // Bronze / Silver / Gold

    // Key Metrics
    dealSize: "$2M - $8M",
    acqExperience: "12 successful acquisitions",
    industry: "Technology, SaaS, and Healthcare",
    timeline: "Ready to close in 60-90 days",
    financing: "Pre-approved funding in place",
    responseRate: "Responds within 4 hours",

    // Professional Background
    prevRoles: "VP of Corporate Development at TechCo, M&A Consultant at Deloitte",
    education: "MBA, Harvard Business School",
    licenses: "Series 7, Series 63 FINRA Licenses",

    // Strategy & Value
    strategy: "Strategic Expansion in high-growth B2B SaaS companies",
    valueProp:
        "Bringing operational expertise, capital, and a strong network to accelerate growth",
    growthStrategy:
        "Focus on organic growth with targeted add-on acquisitions in adjacent markets",

    // Cultural Fit
    communicationStyle: "Collaborative and data-driven",
    values: "Transparency, integrity, and long-term partnerships",

    // Uploaded Documents
    documents: [
        {
        label: "Proof of Funds",
        url: "https://example.com/proof-of-funds.pdf",
        },
        {
        label: "Professional References",
        url: "https://example.com/references.pdf",
        },
        {
        label: "Case Study - SaaS Acquisition",
        url: "https://example.com/case-study.pdf",
        },
    ],
    };

    export default function ProfileView() {
    return (
        <div className="min-h-screen bg-[#FAF7F2] py-10 flex justify-center">
        <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center space-x-4">
                {profileData.photo && (
                <img
                    src={profileData.photo}
                    alt={profileData.name}
                    className="w-20 h-20 rounded-full object-cover"
                />
                )}
                <div>
                <h1 className="text-2xl font-bold text-[#2D5E5E]">
                    {profileData.name}{" "}
                    {profileData.title && `– ${profileData.title}`}
                </h1>
                {profileData.companyName && (
                    <p className="text-gray-600">{profileData.companyName}</p>
                )}
                <p className="text-sm text-gray-500">{profileData.location}</p>
                </div>
            </div>
            {profileData.verificationLevel && (
                <span
                className={`px-4 py-1 rounded-full font-semibold ${badgeStyle(
                    profileData.verificationLevel
                )}`}
                >
                {profileData.verificationLevel} Verified
                </span>
            )}
            </div>

            {/* Key Metrics */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E] mb-2">
                Key Metrics
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                {profileData.dealSize && (
                <div className="p-3 bg-[#FAF7F2] rounded-lg">
                    <p className="font-semibold">Deal Size Range</p>
                    <p>{profileData.dealSize}</p>
                </div>
                )}
                {profileData.acqExperience && (
                <div className="p-3 bg-[#FAF7F2] rounded-lg">
                    <p className="font-semibold">Acquisition Experience</p>
                    <p>{profileData.acqExperience}</p>
                </div>
                )}
                {profileData.industry && (
                <div className="p-3 bg-[#FAF7F2] rounded-lg">
                    <p className="font-semibold">Industry Focus</p>
                    <p>{profileData.industry}</p>
                </div>
                )}
                {profileData.timeline && (
                <div className="p-3 bg-[#FAF7F2] rounded-lg">
                    <p className="font-semibold">Preferred Timeline</p>
                    <p>{profileData.timeline}</p>
                </div>
                )}
                {profileData.financing && (
                <div className="p-3 bg-[#FAF7F2] rounded-lg">
                    <p className="font-semibold">Financing Status</p>
                    <p>{profileData.financing}</p>
                </div>
                )}
                {profileData.responseRate && (
                <div className="p-3 bg-[#FAF7F2] rounded-lg">
                    <p className="font-semibold">Response Rate</p>
                    <p>{profileData.responseRate}</p>
                </div>
                )}
            </div>
            </section>

            {/* Professional Background */}
            {(profileData.education ||
            profileData.prevRoles ||
            profileData.licenses) && (
            <section>
                <h2 className="text-lg font-semibold text-[#2D5E5E] mb-2">
                Professional Background
                </h2>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                {profileData.prevRoles && (
                    <li>Previous Roles: {profileData.prevRoles}</li>
                )}
                {profileData.education && (
                    <li>Education: {profileData.education}</li>
                )}
                {profileData.licenses && (
                    <li>Licenses: {profileData.licenses}</li>
                )}
                </ul>
            </section>
            )}

            {/* Strategy & Value */}
            {(profileData.strategy ||
            profileData.valueProp ||
            profileData.growthStrategy) && (
            <section>
                <h2 className="text-lg font-semibold text-[#2D5E5E] mb-2">
                Strategy & Value
                </h2>
                {profileData.strategy && (
                <p className="text-sm mb-1">
                    <span className="font-semibold">Strategic Intent:</span>{" "}
                    {profileData.strategy}
                </p>
                )}
                {profileData.valueProp && (
                <p className="text-sm mb-1">
                    <span className="font-semibold">Value Proposition:</span>{" "}
                    {profileData.valueProp}
                </p>
                )}
                {profileData.growthStrategy && (
                <p className="text-sm">
                    <span className="font-semibold">Growth Strategy:</span>{" "}
                    {profileData.growthStrategy}
                </p>
                )}
            </section>
            )}

            {/* Cultural Fit */}
            {(profileData.communicationStyle || profileData.values) && (
            <section>
                <h2 className="text-lg font-semibold text-[#2D5E5E] mb-2">
                Cultural Fit & Preferences
                </h2>
                {profileData.communicationStyle && (
                <p className="text-sm mb-1">
                    <span className="font-semibold">Communication Style:</span>{" "}
                    {profileData.communicationStyle}
                </p>
                )}
                {profileData.values && (
                <p className="text-sm">
                    <span className="font-semibold">Values:</span>{" "}
                    {profileData.values}
                </p>
                )}
            </section>
            )}

            {/* Documents */}
            {profileData.documents && profileData.documents.length > 0 && (
            <section>
                <h2 className="text-lg font-semibold text-[#2D5E5E] mb-2">
                Uploaded Documents
                </h2>
                <ul className="list-disc list-inside text-sm text-blue-700">
                {profileData.documents.map((doc, idx) => (
                    <li key={idx}>
                    <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                    >
                        {doc.label}
                    </a>
                    </li>
                ))}
                </ul>
            </section>
            )}
        </div>
        </div>
    );
}
