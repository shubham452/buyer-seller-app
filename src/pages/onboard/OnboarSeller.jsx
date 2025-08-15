import React, { useState } from "react";

const sellerSteps = [
    "Business Basics",
    "Business Snapshot",
    "Deal Preferences",
    "Unique Questions",
    "Readiness & Verification",
    "Trust & Documentation"
    ];

    // Badge computation based on completion and uploads
    function computeVerification(formData) {
    if (
        formData.pnls &&
        formData.taxReturns &&
        formData.customerContracts &&
        formData.assetInventory &&
        formData.references &&
        formData.backgroundCheck
    ) {
        return "Gold";
    }
    if (
        formData.pnls &&
        formData.taxReturns &&
        formData.customerContracts &&
        formData.assetInventory
    ) {
        return "Silver";
    }
    if (formData.pnls && formData.businessName && formData.industry) {
        return "Bronze";
    }
    return null;
    }

    export default function OnboardSeller({ prefill = {} }) {
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState(prefill);

    const verification = computeVerification(formData);

    const onInput = (field, value) =>
        setFormData({ ...formData, [field]: value });

    const onUpload = (field, file) =>
        setFormData({ ...formData, [field]: file.name || "uploaded" });

    return (
        <div className="min-h-screen bg-[#FAF7F2] flex flex-col items-center py-10">
        <div className="max-w-2xl w-full bg-white shadow-lg rounded-lg p-8">
            <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold text-[#2D5E5E]">
                Seller Onboarding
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
            <p className="mb-6 text-gray-600">{sellerSteps[step]}</p>

            {/* Step 0: Business Basics */}
            {step === 0 && (
            <div className="space-y-4">
                <input
                defaultValue={formData.businessName}
                onChange={e => onInput("businessName", e.target.value)}
                placeholder="Business Name"
                className="w-full p-3 border rounded-lg"
                />
                <select
                defaultValue={formData.industry}
                onChange={e => onInput("industry", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Industry</option>
                <option>Technology</option>
                <option>Retail</option>
                {/* ... */}
                </select>
                <input
                defaultValue={formData.years}
                onChange={e => onInput("years", e.target.value)}
                placeholder="Years in Business"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.location}
                onChange={e => onInput("location", e.target.value)}
                placeholder="Primary Location (city, state)"
                className="w-full p-3 border rounded-lg"
                />
                <input
                type="file"
                onChange={e => onUpload("photo", e.target.files[0])}
                className="w-full p-3 border rounded-lg"
                />
            </div>
            )}

            {/* Step 1: Business Snapshot */}
            {step === 1 && (
            <div className="space-y-4">
                <input
                defaultValue={formData.revenue}
                onChange={e => onInput("revenue", e.target.value)}
                placeholder="Annual Revenue"
                className="w-full p-3 border rounded-lg"
                />
                <select
                defaultValue={formData.employees}
                onChange={e => onInput("employees", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Employees</option>
                <option>0-5</option>
                <option>6-25</option>
                <option>26-100</option>
                <option>100+</option>
                </select>
                <input
                defaultValue={formData.revenueModel}
                onChange={e => onInput("revenueModel", e.target.value)}
                placeholder="Primary Revenue Model"
                className="w-full p-3 border rounded-lg"
                />
                <textarea
                defaultValue={formData.special}
                onChange={e => onInput("special", e.target.value)}
                placeholder="What makes your business special?"
                maxLength={200}
                className="w-full p-3 border rounded-lg"
                />
            </div>
            )}

            {/* Step 2: Deal Preferences */}
            {step === 2 && (
            <div className="space-y-4">
                <select
                defaultValue={formData.exitType}
                onChange={e => onInput("exitType", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Type of Exit</option>
                <option>Complete acquisition</option>
                <option>Majority stake</option>
                <option>Partnership</option>
                <option>Asset sale</option>
                </select>
                <select
                defaultValue={formData.timeline}
                onChange={e => onInput("timeline", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Preferred Timeline</option>
                <option>Ready to engage immediately</option>
                <option>3-6 months</option>
                <option>6-12 months</option>
                <option>Just exploring</option>
                </select>
            </div>
            )}

            {/* Step 3: Unique & Cultural Questions */}
            {step === 3 && (
            <div className="space-y-4">
                <textarea
                defaultValue={formData.movieGenre}
                onChange={e => onInput("movieGenre", e.target.value)}
                placeholder="If your business were a movie..."
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.metric}
                onChange={e => onInput("metric", e.target.value)}
                placeholder="Most overlooked metric"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.valueProp}
                onChange={e => onInput("valueProp", e.target.value)}
                placeholder="Buyer's value proposition"
                className="w-full p-3 border rounded-lg"
                />
                <input
                defaultValue={formData.compliment}
                onChange={e => onInput("compliment", e.target.value)}
                placeholder="Weirdest compliment from a customer"
                className="w-full p-3 border rounded-lg"
                />
            </div>
            )}

            {/* Step 4: Deal Readiness & Verification */}
            {step === 4 && (
            <div className="space-y-6">
                {/* Section Heading */}
                <div>
                <label className="block text-lg font-semibold text-[#2D5E5E]">
                    Financial Documentation
                </label>
                <p className="text-sm text-gray-600">
                    These documents help verify your business performance and build buyer confidence.
                    All files are secure and only shared with vetted buyers after you approve.
                </p>
                </div>

                {/* Financial Documentation Ready? */}
                <div>
                <label className="block text-sm font-medium text-gray-700">
                    Financial Documentation Ready?
                </label>
                <select
                    onChange={e => onInput("docsReady", e.target.value)}
                    className="w-full p-3 border rounded-lg"
                >
                    <option>Financial Documentation Ready?</option>
                    <option>Yes</option>
                    <option>Mostly</option>
                    <option>Need help</option>
                </select>
                </div>

                {/* Upload Fields */}
                <div>
                <label className="block mb-1 font-semibold text-[#2D5E5E]">
                    Profit & Loss Statements (last 3 years)
                </label>
                <input
                    type="file"
                    onChange={e => onUpload("pnls", e.target.files[0])}
                    className="w-full p-3 border rounded-lg"
                    accept=".pdf,.doc,.docx,.xls,.xlsx"
                />
                <p className="text-xs text-gray-500 mt-1">
                    Summary of your revenues, costs, and profitability for the last three fiscal years.  
                    Accepted: PDF, Word, Excel • Max 10 MB
                </p>
                </div>

                <div>
                <label className="block mb-1 font-semibold text-[#2D5E5E]">
                    Tax Returns (last 3 years)
                </label>
                <input
                    type="file"
                    onChange={e => onUpload("taxReturns", e.target.files[0])}
                    className="w-full p-3 border rounded-lg"
                    accept=".pdf,.doc,.docx,.xls,.xlsx"
                />
                <p className="text-xs text-gray-500 mt-1">
                    Business tax return filings for the past three years.  
                    Accepted: PDF, Word, Excel • Max 10 MB
                </p>
                </div>

                <div>
                <label className="block mb-1 font-semibold text-[#2D5E5E]">
                    Customer Contracts
                </label>
                <input
                    type="file"
                    onChange={e => onUpload("customerContracts", e.target.files[0])}
                    className="w-full p-3 border rounded-lg"
                    accept=".pdf,.doc,.docx"
                />
                <p className="text-xs text-gray-500 mt-1">
                    Major contracts or client agreements showing long-term revenue sources.  
                    Accepted: PDF, Word • Max 10 MB
                </p>
                </div>

                <div>
                <label className="block mb-1 font-semibold text-[#2D5E5E]">
                    Asset Inventory
                </label>
                <input
                    type="file"
                    onChange={e => onUpload("assetInventory", e.target.files[0])}
                    className="w-full p-3 border rounded-lg"
                    accept=".pdf,.doc,.docx,.xls,.xlsx"
                />
                <p className="text-xs text-gray-500 mt-1">
                    Updated list of assets (equipment, property, vehicles, IP) owned by the business.  
                    Accepted: PDF, Word, Excel • Max 10 MB
                </p>
                </div>

                <div>
                <label className="block mb-1 font-semibold text-[#2D5E5E]">
                    References
                </label>
                <input
                    type="file"
                    onChange={e => onUpload("references", e.target.files[0])}
                    className="w-full p-3 border rounded-lg"
                    accept=".pdf,.doc,.docx"
                />
                <p className="text-xs text-gray-500 mt-1">
                    Letters or contact details from past clients, partners, or advisors.  
                    Accepted: PDF, Word • Max 5 MB
                </p>
                </div>

                <div>
                <label className="block mb-1 font-semibold text-[#2D5E5E]">
                    Background Check Authorization
                </label>
                <input
                    type="file"
                    onChange={e => onUpload("backgroundCheck", e.target.files[0])}
                    className="w-full p-3 border rounded-lg"
                    accept=".pdf,.doc,.docx"
                />
                <p className="text-xs text-gray-500 mt-1">
                    Signed consent form authorizing the buyer platform to perform background verification.  
                    Accepted: PDF, Word • Max 5 MB
                </p>
                </div>
            </div>
)}


            {/* Step 5: Professional Support & Trust */}
            {step === 5 && (
            <div className="space-y-4">
                <select
                defaultValue={formData.accountant}
                onChange={e => onInput("accountant", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Accountant</option>
                <option>Yes</option>
                <option>No</option>
                <option>Need referral</option>
                </select>
                <select
                defaultValue={formData.attorney}
                onChange={e => onInput("attorney", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Attorney</option>
                <option>Yes</option>
                <option>No</option>
                <option>Need referral</option>
                </select>
                <select
                defaultValue={formData.broker}
                onChange={e => onInput("broker", e.target.value)}
                className="w-full p-3 border rounded-lg"
                >
                <option>Business Broker</option>
                <option>Yes</option>
                <option>No</option>
                <option>Interested in our network</option>
                </select>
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
            {step < sellerSteps.length - 1 ? (
                <button
                onClick={() => setStep(step + 1)}
                className="ml-auto px-6 py-2 bg-[#FF7B7B] text-white rounded-lg shadow hover:bg-[#e96b6b]"
                >
                Next
                </button>
            ) : (
                <button
                onClick={() => {
                    console.log("Final Seller Data:", formData);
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
