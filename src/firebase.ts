import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Define the requested firebaseConfig with placeholder values.
// In a real deployment, the user can replace these placeholders with actual values,
// or set the corresponding VITE_FIREBASE_* environment variables in their environment.
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDNuJUraHobV9wPv1769ownK_j7omhdaHU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "demo1-f3b2c.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "demo1-f3b2c",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "demo1-f3b2c.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "469920032921",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:469920032921:web:4f00b1224c549fecdaf008"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize and export Firebase Auth
export const auth = getAuth(app);

// Initialize and export Google Auth Provider with account selection forced
export const googleAuthProvider = new GoogleAuthProvider();

// Enforce account chooser on every sign-in attempt
googleAuthProvider.setCustomParameters({
  prompt: "select_account"
});
