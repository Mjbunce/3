import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDgRJPlcOVjCUZrt-1gGp-QfweBd2OsqCo",
  authDomain: "app04-45729.firebaseapp.com",
  databaseURL: "https://app04-45729-default-rtdb.firebaseio.com",
  projectId: "app04-45729",
  storageBucket: "app04-45729.firebasestorage.app",
  messagingSenderId: "40603163025",
  appId: "1:40603163025:web:62283e37a3650fb520a230"
};


const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth();
export default app;