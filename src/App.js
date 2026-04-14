import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import TaskComponent from "./TaskComponent";
import LogoutButton from "./components/LogoutButton";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>Firebase Task Manager</h1>
        <LogoutButton />
      </div>

      <Routes>
        {/* Public routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Protected route */}
        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <TaskComponent />
            </ProtectedRoute>
          }
        />

        {/* Default route */}
        <Route path="*" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;