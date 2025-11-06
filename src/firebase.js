// Import Firebase SDK functions
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration (replace with your own if needed)
const firebaseConfig = {
  apiKey: "AIzaSyCF7UsiMW3_XHtiVEtENYNgqPnhq3Um-Dw",
  authDomain: "task9-1-e401d.firebaseapp.com",
  projectId: "task9-1-e401d",
  storageBucket: "task9-1-e401d.firebasestorage.app",
  messagingSenderId: "537435867441",
  appId: "1:537435867441:web:f4b53cf1e6b4a45e70c810",
  measurementId: "G-L3WQNL4YMX"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, analytics, auth, db };
