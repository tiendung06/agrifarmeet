import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyDS691E-CAvMjWHHVrKHEXCpZwIIi-M6AA",
  authDomain: "agrifarmeet.firebaseapp.com",
  projectId: "agrifarmeet",
  storageBucket: "agrifarmeet.firebasestorage.app",
  messagingSenderId: "185883044308",
  appId: "1:185883044308:web:9b965071bf7cdec66b0e41",
  measurementId: "G-HMJFRM738X",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
