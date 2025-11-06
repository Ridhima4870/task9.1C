import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./Components/Header";
import Login from "./Routes/Login";
import Signup from "./Routes/Signup";
import Home from "./Routes/Home";
import ProtectedRoute from "./Routes/ProtectedRoute"; // <- Singular!

export default function App() {
  return (
    <div className="min-h-screen w-screen bg-gray-100 flex flex-col">
      {/* Header with Sign-Out */}
      <header className="w-full shadow bg-white sticky top-0 z-10">
        <Header />
      </header>

      {/* Main area */}
      <main className="flex-grow w-full flex items-center justify-center">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected route for authenticated users */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          {/* Default redirect */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </main>
    </div>
  );
}
