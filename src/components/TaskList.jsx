import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, query, where, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

const TaskList = () => {
    const { user } = useAuth();
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        if (!user) return;

        const q = query(
            collection(db, "tasks"),
            where("userId", "==", user.uid)
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const userTasks = snapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setTasks(userTasks);
        });

        return unsubscribe;
    }, [user]);

    const handleDelete = async (taskId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this task?");
        if (!confirmDelete) return;

        await deleteDoc(doc(db, "tasks", taskId));
    };

    return (
        <div style={{ marginTop: "20px" }}>
            <h3>Your Tasks</h3>

            {tasks.length === 0 ? (
                <p>No tasks yet.</p>
            ) : (
                <ul>
                    {tasks.map((task) => (
                        <li key={task.id} style={{ marginBottom: "10px" }}>
                            <strong>{task.taskName}</strong>
                            <br />
                            {task.taskDescription}
                            <br />
                            <button
                                onClick={() => handleDelete(task.id)}
                                style={{ marginTop: "5px" }}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TaskList;