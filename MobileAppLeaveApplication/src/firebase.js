// Import Firebase functions
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA4obEfRAH-_K4xsuUetNzIXSW6gFoWW2o",
  authDomain: "mobileappleaveapplication.firebaseapp.com",
  projectId: "mobileappleaveapplication",
  storageBucket: "mobileappleaveapplication.firebasestorage.app",
  messagingSenderId: "605915995006",
  appId: "1:605915995006:web:2198fbd39ef364129c312f",
  measurementId: "G-X7PWYHM7G5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore database
export const db = getFirestore(app);

// Initialize Authentication
export const auth = getAuth(app);

// Google authentication provider
export const provider = new GoogleAuthProvider();