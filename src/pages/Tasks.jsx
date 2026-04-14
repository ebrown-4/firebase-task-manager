import React from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Tasks = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Your Task Manager</h2>

            <p>Logged in as: <strong>{user?.email}</strong></p>

            <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
                Log Out
            </button>

            {/* Add Task Form */}
            <TaskForm />

            {/* List of Tasks */}
            <TaskList />
        </div>
    );
};

export default Tasks;