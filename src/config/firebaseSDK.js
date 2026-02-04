// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA2fVqxS8-AwRz0XSmwwJ8WGbOV5QXBW5c",
  authDomain: "rapidosgalan.firebaseapp.com",
  projectId: "rapidosgalan",
  storageBucket: "rapidosgalan.firebasestorage.app",
  messagingSenderId: "598523969714",
  appId: "1:598523969714:web:da84c8ec93abeda16489ab"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth