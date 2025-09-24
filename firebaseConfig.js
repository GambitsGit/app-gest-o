// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB97FmOsmiSaERUUhoIy4VfRGP8_AS9TBU",
  authDomain: "gestaobelezaapp.firebaseapp.com",
  projectId: "gestaobelezaapp",
  storageBucket: "gestaobelezaapp.firebasestorage.app",
  messagingSenderId: "230001796035",
  appId: "1:230001796035:web:be851cb01905a78b079376",
  measurementId: "G-8Q8FSMNN70"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);