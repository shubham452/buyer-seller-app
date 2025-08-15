import React from "react";
import { useNavigate } from "react-router-dom";

export default function SignIn({ onSwitch }) {
    const navigate = useNavigate();

    const handleClick = (e) => {
        e.preventDefault();
        navigate("/home");
    };

    return (
        <div className="flex h-screen">
        {/* Left Panel - Sign In Form */}
        <div className="flex flex-col justify-center items-center flex-1 bg-white">
            <div className="text-2xl font-semibold mb-2 text-teal-500">Sign in to BizMatch</div>
            <div className="flex gap-3 mb-4">
            <button className="bg-gray-100 text-xl rounded-full w-10 h-10">f</button>
            <button className="bg-gray-100 text-xl rounded-full w-10 h-10">G+</button>
            <button className="bg-gray-100 text-xl rounded-full w-10 h-10">in</button>
            </div>
            <span className="text-gray-500 text-sm mb-4">or use your email account:</span>
            <form className="flex flex-col w-64 gap-3">
            <input type="email" placeholder="Email" className="p-3 border rounded-md"  />
            <input type="password" placeholder="Password" className="p-3 border rounded-md"  />
            <span className="text-xs text-gray-400 cursor-pointer mb-2 hover:underline">Forgot your password?</span>
            <button
                type="submit"
                onClick={handleClick}
                className="bg-teal-400 text-white rounded-full p-2 font-medium"
            >
                Sign In
            </button>
            </form>
        </div>

        {/* Right Panel - Switch to Sign Up */}
        <div className="flex flex-col justify-center items-center flex-1 bg-gradient-to-br from-teal-300 to-cyan-400 text-white rounded-l-[2.5rem]">
            <div className="text-2xl font-semibold mb-3">Hello, Friend!</div>
            <div className="mb-6 text-center">Enter your personal details<br />and start journey with us</div>
            <button
            className="border border-white rounded-full py-3 px-12 font-medium"
            onClick={onSwitch}
            >
            Sign Up
            </button>
        </div>
        </div>
    );
}
