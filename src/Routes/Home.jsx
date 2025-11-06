import React from "react";
import { auth } from "../firebase.js";

export default function Home() {
  const user = auth.currentUser;

  return (
    <div className="text-center bg-white p-10 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        Welcome to DEV@Deakin
      </h1>
      {user && (
        <p className="text-lg text-gray-700">
          Logged in as: <span className="font-semibold">{user.email}</span>
        </p>
      )}
      <p className="mt-4 text-gray-600">
        Explore your dashboard and enjoy secure access.
      </p>
    </div>
  );
}
