import React from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Header() {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      alert("You have signed out successfully!");
      navigate("/login");
    } catch (error) {
      console.error("Error signing out:", error.message);
    }
  };

  return (
    <header className="header">
      <h1 className="logo">DEV@Deakin App</h1>
      <button onClick={handleSignOut} className="signout-btn">
        Sign Out
      </button>
    </header>
  );
}
