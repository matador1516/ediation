// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth,getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCgdwCEYnXGaY1nEWgyFRRf8Bv7F2huCbM",
  authDomain: "edication-4b09b.firebaseapp.com",
  projectId: "edication-4b09b",
  storageBucket: "edication-4b09b.firebasestorage.app",
  messagingSenderId: "913828741457",
  appId: "1:913828741457:web:7d14cdb8818d65c26b5370"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig) 
export const db = getFirestore(app)
export const auth = initializeAuth(app,{
  persistence:getReactNativePersistence(AsyncStorage)
})