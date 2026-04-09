// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider, signInWithPopup, FacebookAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJv-uFa5nvtwiL5mqvMWocwfc2ccw-Be0",
  authDomain: "abrafz-cf871.firebaseapp.com",
  projectId: "abrafz-cf871",
  storageBucket: "abrafz-cf871.firebasestorage.app",
  messagingSenderId: "243687928870",
  appId: "1:243687928870:web:c0671574a54ad5ca7d22e7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const provider2 = new FacebookAuthProvider();