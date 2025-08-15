import React, { useState } from "react";
import SignIn from "./SignIn";
import SignUp from "./SignUp";

export default function Auth() {
    const [isSignIn, setIsSignIn] = useState(true);

    const handleSwitch = () => {
        setIsSignIn(!isSignIn);
    };

    return (
        <div>
        {isSignIn ? (
            <SignUp onSwitch={handleSwitch} />
        ) : (
            <SignIn onSwitch={handleSwitch} />
        )}
        </div>
    );
}