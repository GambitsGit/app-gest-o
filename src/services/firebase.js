import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB97FmOsmiSaERUUhoIy4VfRGP8_AS9TBU",
  authDomain: "gestaobelezaapp.firebaseapp.com",
  projectId: "gestaobelezaapp",
  storageBucket: "gestaobelezaapp.firebasestorage.app",
  messagingSenderId: "230001796035",
  appId: "1:230001796035:web:be851cb01905a78b079376",
  measurementId: "G-8Q8FSMNN70",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);