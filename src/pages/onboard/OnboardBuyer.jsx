import React, { useState } from "react";

const buyerSteps = [
    "Profile Basics",
    "Professional Background",
    "Investment Criteria",
    "Strategic & Operational Intent",
    "Credentials & Verification",
    "Trust & Cultural Fit"
    ];

    function computeVerification(formData) {
    if (
        formData.photo &&
        formData.linkedIn &&
        formData.phone &&
        formData.proofOfFunds &&
        formData.references &&
        formData.backgroundCheck
    ) {
        return "Gold";
    }
    if (
        formData.photo &&
        formData.linkedIn &&
        formData.phone &&
        formData.proofOfFunds
    ) {
        return "Silver";
    }
    if (formData.photo && formData.linkedIn && formData.phone) {
        return "Bronze";
    }
    return null;
    }

    export default function OnboardBuyer({ prefill = {} }) {
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState(prefill);

    const verification = computeVerification(formData);

    const onInput = (field, value) =>
        setFormData({ ...formData, [field]: value });

    // Simplified uploads
    const onUpload = (field, file) =>
        setFormData({ ...formData, [field]: file.name || "uploaded" });

    return (
        <div className="min-h-screen bg-[#FAF7F2] flex flex-col items-center py-10">
        <div className="max-w-2xl w-full bg-white shadow-lg rounded-lg p-8">
            <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold text-[#2D5E5E]">
                Buyer Onboarding
            </h1>
            {verification && (
                <span
                className={`px-3 py-1 rounded-full font-medium 
                    ${
                    verification === "Gold"
                        ? "bg-yellow-300 text-yellow-900"
                        : verification === "Silver"
                        ? "bg-gray-400 text-white"
                        : "bg-orange-300 text-orange-900"
                    }`}
                >
                {verification} Verified
                </span>
            )}
            </div>
            <p className="mb-6 text-gray-600">{buyerSteps[step]}</p>

            {step === 0 && (
            <div className="space-y-4">
                <input
                defaultValue={formData.buyerName}
                onChange={e => onInput("buyerName", e.target.value)}
                placeholder="Full Name & Title"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.companyName}
                onChange={e => onInput("companyName", e.target.value)}
                placeholder="Company/Investment Entity Name"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.photo}
                type="file"
                onChange={e => onUpload("photo", e.target.files[0])}
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.linkedIn}
                onChange={e => onInput("linkedIn", e.target.value)}
                placeholder="LinkedIn Profile URL"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.phone}
                onChange={e => onInput("phone", e.target.value)}
                placeholder="Phone Number"
                className="w-full p-3 border rounded-lg"
                />
            </div>
            )}

            {step === 1 && (
            <div className="space-y-4">
                <select
                defaultValue={formData.acqExperience}
                onChange={e => onInput("acqExperience", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Years of M&A Experience</option>
                <option value="first">First-time buyer</option>
                <option value="2-5">2-5 deals</option>
                <option value="5plus">5+ deals</option>
                </select>
                {(formData.acqExperience === "2-5" ||
                formData.acqExperience === "5plus") && (
                <>
                    <input
                    defaultValue={formData.prevRoles}
                    onChange={e => onInput("prevRoles", e.target.value)}
                    placeholder="Previous Relevant Roles"
                    className="w-full p-3 border rounded-lg"
                    />
                    <input
                    defaultValue={formData.education}
                    onChange={e => onInput("education", e.target.value)}
                    placeholder="Business/Education, Certifications"
                    className="w-full p-3 border rounded-lg"
                    />
                    <input
                    defaultValue={formData.licenses}
                    onChange={e => onInput("licenses", e.target.value)}
                    placeholder="Professional Licenses"
                    className="w-full p-3 border rounded-lg"
                    />
                </>
                )}
                {(formData.acqExperience === "5plus") && (
                <textarea
                    defaultValue={formData.successStories}
                    onChange={e => onInput("successStories", e.target.value)}
                    placeholder="2-3 Success Story Summaries"
                    className="w-full p-3 border rounded-lg"
                />
                )}
            </div>
            )}

            {step === 2 && (
            <div className="space-y-4">
                <input
                defaultValue={formData.industries}
                onChange={e => onInput("industries", e.target.value)}
                placeholder="Core/Preferred Industries"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.adjacentIndustries}
                onChange={e => onInput("adjacentIndustries", e.target.value)}
                placeholder="Adjacent Industries (optional)"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.avoidedIndustries}
                onChange={e => onInput("avoidedIndustries", e.target.value)}
                placeholder="Industries you will NOT consider"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.dealSize}
                onChange={e => onInput("dealSize", e.target.value)}
                placeholder="Deal Size Range"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.geography}
                onChange={e => onInput("geography", e.target.value)}
                placeholder="Primary Markets"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.expansionTargets}
                onChange={e => onInput("expansionTargets", e.target.value)}
                placeholder="Expansion Targets (optional)"
                className="w-full p-3 border rounded-lg"
                />
                <select
                defaultValue={formData.businessStage}
                onChange={e => onInput("businessStage", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Target Business Stage</option>
                <option>Startup</option>
                <option>Growth</option>
                <option>Mature</option>
                <option>Distressed</option>
                </select>
            </div>
            )}

            {step === 3 && (
            <div className="space-y-4">
                <select
                defaultValue={formData.strategy}
                onChange={e => onInput("strategy", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Acquisition Strategy</option>
                <option>Strategic Expansion</option>
                <option>Financial Investment</option>
                <option>Acqui-hire</option>
                <option>Technology/IP Acquisition</option>
                <option>Market Entry</option>
                <option>Portfolio Diversification</option>
                </select>
                <input
                defaultValue={formData.holdPeriod}
                onChange={e => onInput("holdPeriod", e.target.value)}
                placeholder="Typical Hold Period (years)"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.growthStrategy}
                onChange={e => onInput("growthStrategy", e.target.value)}
                placeholder="Growth & Value Creation Approach"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.integration}
                onChange={e => onInput("integration", e.target.value)}
                placeholder="Integration Approach (maintain independent/full integrate)"
                className="w-full p-3 border rounded-lg"
                />
            </div>
            )}

            {step === 4 && (
            <div className="space-y-4">
                <input
                defaultValue={formData.cashAvailable}
                onChange={e => onInput("cashAvailable", e.target.value)}
                placeholder="Cash Available for Deployment ($)"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.financingPartners}
                onChange={e => onInput("financingPartners", e.target.value)}
                placeholder="Financing Partners (banks/PE/etc)"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.debtCapacity}
                onChange={e => onInput("debtCapacity", e.target.value)}
                placeholder="Debt Capacity (optional, $)"
                className="w-full p-3 border rounded-lg"
                />
                <input
                type="file"
                onChange={e => onUpload("proofOfFunds", e.target.files[0])}
                className="w-full p-3 border rounded-lg"
                />
                <input
                type="file"
                onChange={e => onUpload("references", e.target.files[0])}
                className="w-full p-3 border rounded-lg"
                />
                <input
                type="file"
                onChange={e => onUpload("backgroundCheck", e.target.files[0])}
                className="w-full p-3 border rounded-lg"
                />
            </div>
            )}

            {step === 5 && (
            <div className="space-y-4">
                <select
                defaultValue={formData.communicationStyle}
                onChange={e => onInput("communicationStyle", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Communication Style</option>
                <option>Formal</option>
                <option>Collaborative</option>
                <option>Direct</option>
                {/* add more as desired */}
                </select>
                <select
                defaultValue={formData.decisionProcess}
                onChange={e => onInput("decisionProcess", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Decision-Making Process</option>
                <option>Solo decision</option>
                <option>Small team</option>
                <option>Board approval required</option>
                </select>
                <input
                defaultValue={formData.values}
                onChange={e => onInput("values", e.target.value)}
                placeholder="Your values/business principles"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.superpower}
                onChange={e => onInput("superpower", e.target.value)}
                placeholder="Acquisition Superpower"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.idealMonday}
                onChange={e => onInput("idealMonday", e.target.value)}
                placeholder="Ideal Post-Deal Monday"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.trend}
                onChange={e => onInput("trend", e.target.value)}
                placeholder="Business trend others are missing?"
                className="w-full p-3 border rounded-lg"
                />
            </div>
            )}

            {/* Navigation */}
            <div className="mt-6 flex justify-between">
            {step > 0 && (
                <button onClick={() => setStep(step - 1)}
                className="px-6 py-2 bg-gray-300 rounded-lg shadow"
                >
                Back
                </button>
            )}
            {step < buyerSteps.length - 1 ? (
                <button
                onClick={() => setStep(step + 1)}
                className="ml-auto px-6 py-2 bg-[#FF7B7B] text-white rounded-lg shadow hover:bg-[#e96b6b]"
                >
                Next
                </button>
            ) : (
                <button
                onClick={() => {
                    console.log('Final Buyer Data:', formData);
                    // submit logic here
                    alert("Submitted!");
                }}
                className="ml-auto px-6 py-2 bg-[#9CAF88] text-white rounded-lg shadow hover:bg-[#89a676]"
                >
                Submit
                </button>
            )}
            </div>
        </div>
        </div>
    );
}
