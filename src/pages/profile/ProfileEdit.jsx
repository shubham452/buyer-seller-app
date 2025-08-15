import React, { useState } from "react";

// badge utility as before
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

    // simple verification computation, expand as needed
    function computeVerification(formData) {
    if (
        formData.pnls &&
        formData.taxReturns &&
        formData.customerContracts &&
        formData.assetInventory &&
        formData.references &&
        formData.backgroundCheck
    ) return "Gold";
    if (
        formData.pnls &&
        formData.taxReturns &&
        formData.customerContracts &&
        formData.assetInventory
    ) return "Silver";
    if (formData.pnls && formData.name && formData.industry) return "Bronze";
    return null;
    }

    export default function ProfileEdit({ profileData, onSave }) {
    // Make a local copy to edit without mutating prop
    const [formData, setFormData] = useState({ ...profileData });
    const [saving, setSaving] = useState(false);

    const verification = computeVerification(formData);

    const onInput = (field, value) => setFormData({ ...formData, [field]: value });

    const onUpload = (field, file) =>
        setFormData({ ...formData, [field]: file.name || "uploaded" }); // handle for real uploads as needed

    // Save/cancel/submit logic
    const handleSave = async () => {
        setSaving(true);
        // call API or parent callback
        await onSave(formData);
        setSaving(false);
    };

    return (
        <div className="min-h-screen bg-[#FAF7F2] py-10 flex justify-center">
        <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg p-6 space-y-6">

            {/* Header */}
            <div className="flex items-center justify-between border-b pb-4">
            <div className="flex items-center space-x-4">
                {formData.photo && (
                // Show if preview URL, else show upload input
                typeof formData.photo === "string" ? (
                    <img
                    src={formData.photo}
                    alt={formData.name}
                    className="w-20 h-20 rounded-full object-cover"
                    />
                ) : (
                    <span>Preview will show after upload</span>
                )
                )}
                <div>
                <input
                    className="text-xl font-bold text-[#2D5E5E] bg-[#FAF7F2] p-1 rounded mb-1 w-full"
                    value={formData.name || ""}
                    onChange={e => onInput("name", e.target.value)}
                    placeholder="Full Name"
                />
                <input
                    className="text-gray-600 bg-[#FAF7F2] p-1 rounded w-full"
                    value={formData.title || ""}
                    onChange={e => onInput("title", e.target.value)}
                    placeholder="Title/Role"
                />
                <input
                    className="text-gray-600 bg-[#FAF7F2] p-1 rounded w-full"
                    value={formData.companyName || ""}
                    onChange={e => onInput("companyName", e.target.value)}
                    placeholder="Company Name"
                />
                <input
                    className="text-sm text-gray-500 bg-[#FAF7F2] p-1 rounded w-full"
                    value={formData.location || ""}
                    onChange={e => onInput("location", e.target.value)}
                    placeholder="Location"
                />
                </div>
            </div>
            <div>
                <input
                type="file"
                onChange={e => onUpload("photo", e.target.files[0])}
                className="block text-xs my-2"
                accept="image/*"
                />
                {verification && (
                <span
                    className={`px-4 py-1 rounded-full font-semibold ${badgeStyle(verification)}`}
                >
                    {verification} Verified
                </span>
                )}
            </div>
            </div>

            {/* Key Metrics */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E] mb-2">Key Metrics</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <input
                className="p-3 border rounded-lg"
                value={formData.dealSize || ""}
                onChange={e => onInput("dealSize", e.target.value)}
                placeholder="Deal Size Range"
                />
                <input
                className="p-3 border rounded-lg"
                value={formData.acqExperience || ""}
                onChange={e => onInput("acqExperience", e.target.value)}
                placeholder="Acquisition Experience"
                />
                <input
                className="p-3 border rounded-lg"
                value={formData.industry || ""}
                onChange={e => onInput("industry", e.target.value)}
                placeholder="Industry Focus"
                />
                <input
                className="p-3 border rounded-lg"
                value={formData.timeline || ""}
                onChange={e => onInput("timeline", e.target.value)}
                placeholder="Preferred Timeline"
                />
                <input
                className="p-3 border rounded-lg"
                value={formData.financing || ""}
                onChange={e => onInput("financing", e.target.value)}
                placeholder="Financing Status"
                />
                <input
                className="p-3 border rounded-lg"
                value={formData.responseRate || ""}
                onChange={e => onInput("responseRate", e.target.value)}
                placeholder="Response Rate"
                />
            </div>
            </section>

            {/* Professional Background */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E] mb-2">
                Professional Background
            </h2>
            <input
                className="p-3 border rounded-lg mb-1"
                value={formData.prevRoles || ""}
                onChange={e => onInput("prevRoles", e.target.value)}
                placeholder="Previous Roles/Career History"
            />
            <input
                className="p-3 border rounded-lg mb-1"
                value={formData.education || ""}
                onChange={e => onInput("education", e.target.value)}
                placeholder="Education (school, certifications)"
            />
            <input
                className="p-3 border rounded-lg"
                value={formData.licenses || ""}
                onChange={e => onInput("licenses", e.target.value)}
                placeholder="Professional Licenses"
            />
            </section>

            {/* Strategy & Value Section */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E] mb-2">
                Strategy & Value
            </h2>
            <input
                className="p-3 border rounded-lg mb-1"
                value={formData.strategy || ""}
                onChange={e => onInput("strategy", e.target.value)}
                placeholder="Strategic Intent"
            />
            <input
                className="p-3 border rounded-lg mb-1"
                value={formData.valueProp || ""}
                onChange={e => onInput("valueProp", e.target.value)}
                placeholder="Value Proposition"
            />
            <input
                className="p-3 border rounded-lg"
                value={formData.growthStrategy || ""}
                onChange={e => onInput("growthStrategy", e.target.value)}
                placeholder="Growth/Value Creation Approach"
            />
            </section>

            {/* Cultural Fit */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E] mb-2">
                Cultural Fit & Preferences
            </h2>
            <input
                className="p-3 border rounded-lg mb-1"
                value={formData.communicationStyle || ""}
                onChange={e => onInput("communicationStyle", e.target.value)}
                placeholder="Communication Style"
            />
            <input
                className="p-3 border rounded-lg"
                value={formData.values || ""}
                onChange={e => onInput("values", e.target.value)}
                placeholder="Your Values/Business Principles"
            />
            </section>

            {/* Uploaded Documents */}
            <section>
            <h2 className="text-lg font-semibold text-[#2D5E5E] mb-2">
                Uploaded Documents
            </h2>
            {["pnls", "taxReturns", "customerContracts", "assetInventory", "references", "backgroundCheck"].map(label => (
                <div key={label} className="mb-2">
                <label className="font-semibold block text-sm">{label.replace(/([A-Z])/g, " $1")}</label>
                <input
                    type="file"
                    onChange={e => onUpload(label, e.target.files[0])}
                    className="block"
                    accept=".pdf,.doc,.docx,.xls,.xlsx"
                />
                {formData[label] && typeof formData[label] === "string" && (
                    <div className="text-xs text-blue-700 mt-1">Current: {formData[label]}</div>
                )}
                </div>
            ))}
            </section>

            {/* Save */}
            <div className="flex justify-end space-x-4 pt-6">
            <button
                onClick={handleSave}
                disabled={saving}
                className="px-8 py-2 rounded-lg shadow bg-[#2D5E5E] text-white font-semibold hover:bg-[#184646]"
            >
                {saving ? "Saving..." : "Save Changes"}
            </button>
            </div>
        </div>
        </div>
    );
}
