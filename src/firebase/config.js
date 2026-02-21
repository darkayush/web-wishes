// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCCdEx5Vxc0Z9ECqf2vETlqeXpPEZhb3_g",
  authDomain: "birthday-wishes-72422.firebaseapp.com",
  projectId: "birthday-wishes-72422",
  storageBucket: "birthday-wishes-72422.firebasestorage.app",
  messagingSenderId: "1098058350493",
  appId: "1:1098058350493:web:c97c500b95a3003b42f974",
  measurementId: "G-FB6Q4ZX2V0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);