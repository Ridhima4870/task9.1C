import React from "react";
import { useNavigate } from "react-router-dom";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

export default function Header() {
  const navigate = useNavigate();
  const [user, setUser] = React.useState(null);

  //Check if a user is logged in or not
  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe(); // cleanup listener 
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth); // log out the user
      alert("You have signed out successfully!");
      navigate("/login"); // redirect to login page
    } catch (error) {
      console.error("Error signing out:", error.message);
    }
  };

  return (
    <header className="header">
      <h1 className="logo">DEV@Deakin App</h1>

      {/* Show Sign Out button ONLY if user is logged in */}
      {user && (
        <button onClick={handleSignOut} className="signout-btn">
          Sign Out
        </button>
      )}
    </header>
  );
}
