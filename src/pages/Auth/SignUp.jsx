import React from "react";
import { useNavigate } from "react-router-dom";
export default function SignUp({ onSwitch }) {
    const navigate = useNavigate();
    const handleClick=(e)=>{
        e.preventDefault();
        navigate('/home');
    }
    return (
        <div className="flex h-screen">
        {/* Left Panel - Switch to Sign In */}
        <div className="flex flex-col justify-center items-center flex-1 bg-gradient-to-br from-teal-300 to-cyan-400 text-white rounded-r-[2.5rem]">
            <div className="text-2xl font-semibold mb-3">Welcome Back!</div>
            <div className="mb-6 text-center">
            To keep connected with us<br />please login with your personal info
            </div>
            <button
            className="border border-white rounded-full py-3 px-12 font-medium"
            onClick={onSwitch}
            >
            Sign In
            </button>
        </div>

        {/* Right Panel - Sign Up Form */}
        <div className="flex flex-col justify-center items-center flex-1 bg-white">
            <div className="text-2xl font-semibold mb-2 text-teal-500">Create Account</div>
            <div className="flex gap-3 mb-4">
            <button className="bg-gray-100 text-xl rounded-full w-10 h-10">f</button>
            <button className="bg-gray-100 text-xl rounded-full w-10 h-10">G+</button>
            <button className="bg-gray-100 text-xl rounded-full w-10 h-10">in</button>
            </div>
            <span className="text-gray-500 text-sm mb-4">or use your email for registration:</span>
            <form className="flex flex-col w-64 gap-3">
            <input type="text" placeholder="Name" className="p-3 border rounded-md" />
            <input type="email" placeholder="Email" className="p-3 border rounded-md" />
            <input type="password" placeholder="Password" className="p-3 border rounded-md" />
            <button type="submit" onClick={handleClick} className="bg-teal-400 text-white rounded-full p-2 font-medium mt-2">Sign Up</button>
            </form>
        </div>
        </div>
    );
    }
