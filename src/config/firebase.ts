import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

// Firebase configuration
// Replace these values with your actual Firebase project configuration
// You can find these in your Firebase Console: Project Settings > General > Your apps
const firebaseConfig = {
  apiKey: "AIzaSyA3DKonOGZaAHvBS_qYjM9QUMvOt9A0L0M",
  authDomain: "ocr-puc.firebaseapp.com",
  projectId: "ocr-puc",
  storageBucket: "ocr-puc.firebasestorage.app",
  messagingSenderId: "1035656258294",
  appId: "1:1035656258294:web:9d9d6b2e66e971890842d7",
  measurementId: "G-WB6Y3B49SP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Analytics
export const analytics = getAnalytics(app);

// Initialize Firebase Authentication
export const auth = getAuth(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();

export default app;

