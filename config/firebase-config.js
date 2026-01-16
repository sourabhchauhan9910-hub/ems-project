// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBJLFnogvil9Cyq2nzDyV9Km0ArsQuBtws",
  authDomain: "emsproject-5a63b.firebaseapp.com",
  projectId: "emsproject-5a63b",
  storageBucket: "emsproject-5a63b.firebasestorage.app",
  messagingSenderId: "591045703847",
  appId: "1:591045703847:web:b942fc3b831b7950fac382"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// We are connection our database with application
export const db = getFirestore(app)