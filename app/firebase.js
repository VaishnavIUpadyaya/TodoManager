// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCxmGbSqK_Bkju7-9wiESuZ64J2VWBTPPM",
  authDomain: "todo-1ad2c.firebaseapp.com",
  projectId: "todo-1ad2c",
  storageBucket: "todo-1ad2c.firebasestorage.app",
  messagingSenderId: "711457252032",
  appId: "1:711457252032:web:784a00e5bac7aa3f8a4325"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth= getAuth(app);
export const db= getFirestore(app);