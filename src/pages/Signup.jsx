import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Signup = () => {
    const { signup } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            await signup(email, password);
            navigate("/tasks");
        } catch (error) {
            console.error("Signup error:", error);
            alert("Error signing up. Check console for details.");
        }
    };

    return (
        <div>
            <h2>Create Account</h2>
            <form onSubmit={handleSignup}>
                <input
                    type="email"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                />

                <button type="submit">Sign Up</button>
            </form>
        </div>
    );
};

export default Signup;
