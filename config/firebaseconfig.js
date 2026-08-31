// Import the functions you need from the SDKs you need
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: "agatechweb.firebaseapp.com",
  projectId: "agatechweb",
  storageBucket: "agatechweb.firebasestorage.app",
  messagingSenderId: "752708496163",
  appId: "1:752708496163:web:389020d1faa14719c3ba96",
};
console.log("API KEY LOADED:", !!firebaseConfig.apiKey);

// Initialize Firebase
let app;
try {
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }
} catch (error) {
  console.error("firebase initialization error", error);
  throw error;
}

// Get firestore db
const db = getFirestore(app);

// Initialize auth with AsyncStorage persistence.
// This must be a single persistent instance so the session survives
// app restarts and the "login after reopen" bug does not happen.
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  console.warn(
    "Firebase auth was already initialized. Reusing the existing instance.",
    error,
  );
  auth = getAuth(app);
}

export { app, auth, db };

