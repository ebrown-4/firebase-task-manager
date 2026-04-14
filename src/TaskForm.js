import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

const TaskForm = () => {
    const { user } = useAuth();
    const [taskName, setTaskName] = useState("");
    const [taskDescription, setTaskDescription] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (taskName.trim() === "" || taskDescription.trim() === "") {
            alert("Task name and description cannot be empty.");
            return;
        }

        await addDoc(collection(db, "tasks"), {
            userId: user.uid,
            taskName: taskName.trim(),
            taskDescription: taskDescription.trim(),
            createdAt: serverTimestamp(),
        });

        setTaskName("");
        setTaskDescription("");
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
            <h3>Add a New Task</h3>

            <input
                type="text"
                placeholder="Task Name"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                style={{ marginRight: "10px" }}
            />

            <input
                type="text"
                placeholder="Task Description"
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)}
                style={{ marginRight: "10px" }}
            />

            <button type="submit">Add Task</button>
        </form>
    );
};

export default TaskForm;