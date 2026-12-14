import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAF89Aw1GYNcPKet6bvQLwkPpD8NXfcFUo",
  authDomain: "bloom-floral.firebaseapp.com",
  projectId: "bloom-floral",
  storageBucket: "bloom-floral.firebasestorage.app",
  messagingSenderId: "828309425844",
  appId: "1:828309425844:web:5c438ce90fa527629291e1",
  measurementId: "G-V81TF6GHZT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);