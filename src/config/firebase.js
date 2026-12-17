
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";



const firebaseConfig = {
  apiKey: "AIzaSyCn319UylHUhjO6egifdoLZ-0nO5AsYcZ4",
  authDomain: "blog-app-me-be019.firebaseapp.com",
  projectId: "blog-app-me-be019",
  storageBucket: "blog-app-me-be019.firebasestorage.app",
  messagingSenderId: "996401806164",
  appId: "1:996401806164:web:7a2e038675cbb83a85a6c1",
  measurementId: "G-YBPN70VR14"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;
