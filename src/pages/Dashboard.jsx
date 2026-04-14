import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Welcome to Your Dashboard</h2>

            <p>You are logged in as:</p>
            <strong>{user?.email}</strong>

            <br /><br />

            <button onClick={handleLogout} style={{ padding: "10px 20px" }}>
                Log Out
            </button>

            <br /><br />

            <button
                onClick={() => navigate("/tasks")}
                style={{ padding: "10px 20px" }}
            >
                Go to Your Tasks
            </button>
        </div>
    );
};

export default Dashboard;