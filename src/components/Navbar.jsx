import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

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

    export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDashboardOpen, setIsDashboardOpen] = useState(false);
    const [isListingsOpen, setIsListingsOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const verificationLevel = "Gold"; // replace with dynamic auth
    const navRef = useRef();

    // Close all dropdowns on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
        if (navRef.current && !navRef.current.contains(e.target)) {
            setIsDashboardOpen(false);
            setIsListingsOpen(false);
            setIsProfileOpen(false);
        }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <nav className="bg-white shadow-md fixed w-full z-50" ref={navRef}>
        <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <Link to="/home" className="flex items-center space-x-2">
                <span className="text-2xl font-bold text-[#2D5E5E]">BizMatch</span>
            </Link>

            {/* Desktop menu */}
            <div className="hidden md:flex items-center space-x-6">
                {/* Public links */}
                <Link to="/home" className="text-gray-700 hover:text-[#FF7B7B]">Home</Link>
                <Link to="/deals" className="text-gray-700 hover:text-[#FF7B7B]">Deals</Link>

                {/* Dashboard dropdown */}
                <div className="relative">
                <button
                    onClick={() => {
                    setIsDashboardOpen(!isDashboardOpen);
                    setIsListingsOpen(false);
                    setIsProfileOpen(false);
                    }}
                    className="text-gray-700 hover:text-[#FF7B7B]"
                >
                    Dashboard ▾
                </button>
                {isDashboardOpen && (
                    <div className="absolute bg-white shadow-md rounded-md mt-2 w-48 z-50">
                    <Link to="/buyer/dashboard" className="block px-4 py-2 hover:bg-gray-100">
                        Buyer Dashboard
                    </Link>
                    <Link to="/seller/dashboard" className="block px-4 py-2 hover:bg-gray-100">
                        Seller Dashboard
                    </Link>
                    </div>
                )}
                </div>

                {/* Listings dropdown */}
                <div className="relative">
                <button
                    onClick={() => {
                    setIsListingsOpen(!isListingsOpen);
                    setIsDashboardOpen(false);
                    setIsProfileOpen(false);
                    }}
                    className="text-gray-700 hover:text-[#FF7B7B]"
                >
                    Listings ▾
                </button>
                {isListingsOpen && (
                    <div className="absolute bg-white shadow-md rounded-md mt-2 w-48 z-50">
                    <Link to="/buyer/listings" className="block px-4 py-2 hover:bg-gray-100">
                        Buyer Listings
                    </Link>
                    <Link to="/seller/listings" className="block px-4 py-2 hover:bg-gray-100">
                        Seller Listings
                    </Link>
                    </div>
                )}
                </div>

                {/* Profile dropdown */}
                <div className="relative">
                <button
                    onClick={() => {
                    setIsProfileOpen(!isProfileOpen);
                    setIsDashboardOpen(false);
                    setIsListingsOpen(false);
                    }}
                    className="relative block rounded-full overflow-hidden border-2 border-gray-600"
                >
                    <img
                    className="h-8 w-8 rounded-full object-cover"
                    src="https://via.placeholder.com/30"
                    alt="User"
                    />
                    {verificationLevel && (
                    <span
                        className={`absolute -bottom-1 -right-1 px-1 text-xs rounded-full font-semibold ${badgeStyle(
                        verificationLevel
                        )}`}
                    >
                        {verificationLevel[0]}
                    </span>
                    )}
                </button>
                {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-50">
                    <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">
                        View Profile
                    </Link>
                    <Link to="/profile/edit" className="block px-4 py-2 hover:bg-gray-100">
                        Edit Profile
                    </Link>
                    <Link to="/" className="block px-4 py-2 hover:bg-gray-100">
                        Logout
                    </Link>
                    </div>
                )}
                </div>
            </div>

            {/* Mobile toggle */}
            <div className="md:hidden">
                <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700"
                >
                {isMenuOpen ? "✖" : "☰"}
                </button>
            </div>
            </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
            <div className="md:hidden bg-white shadow-md">
            <Link to="/home" className="block px-4 py-2 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/deals" className="block px-4 py-2 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>Deals</Link>

            <div className="px-4 py-2 font-semibold">Dashboard</div>
            <Link to="/buyer/dashboard" className="block px-6 py-2 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>Buyer Dashboard</Link>
            <Link to="/seller/dashboard" className="block px-6 py-2 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>Seller Dashboard</Link>

            <div className="px-4 py-2 font-semibold">Listings</div>
            <Link to="/buyer/listings" className="block px-6 py-2 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>Buyer Listings</Link>
            <Link to="/seller/listings" className="block px-6 py-2 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>Seller Listings</Link>

            <div className="px-4 py-2 font-semibold">Profile</div>
            <Link to="/profile" className="block px-6 py-2 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>View Profile</Link>
            <Link to="/profile/edit" className="block px-6 py-2 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>Edit Profile</Link>
            <Link to="/logout" className="block px-6 py-2 hover:bg-gray-100" onClick={() => setIsMenuOpen(false)}>Logout</Link>
            </div>
        )}
        </nav>
    );
}
