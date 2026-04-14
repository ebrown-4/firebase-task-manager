import React from "react";
import { useAuth } from "../context/AuthContext";

function LogoutButton() {
    const { logout, user } = useAuth();

    // If no user is logged in, don't show the button
    if (!user) return null;

    return (
        <button onClick={logout} style={{ marginLeft: "20px" }}>
            Logout
        </button>
    );
}

export default LogoutButton;