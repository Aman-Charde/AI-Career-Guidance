// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"; 
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDCDYD5EryvvixZNZfXuRRG2b8sYSmXW7w",
  authDomain: "aipoweredcareerguidance.firebaseapp.com",
  projectId: "aipoweredcareerguidance",
  storageBucket: "aipoweredcareerguidance.firebasestorage.app",
  messagingSenderId: "641927740663",
  appId: "1:641927740663:web:05fe43842d64f1188c27f2",
  measurementId: "G-WXMFBJS8JY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider }; 