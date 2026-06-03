// firebaseConfig.js
// Replace all values below with your Firebase project credentials.
// Firebase Console → Project Settings → Your Apps → SDK setup → Config

import { initializeApp } from "firebase/app";
import { getDatabase }   from "firebase/database";

const firebaseConfig = {
 apiKey: "AIzaSyCbPvcsXsUrp4G6pV87BozONLKDlUW4aEo",
  authDomain: "jobtracker-5cbdf.firebaseapp.com",
  databaseURL: "https://jobtracker-5cbdf-default-rtdb.firebaseio.com",
  projectId: "jobtracker-5cbdf",
  storageBucket: "jobtracker-5cbdf.firebasestorage.app",
  messagingSenderId: "775207241773",
  appId: "1:775207241773:web:b3e9fa1416da531e9ad0a4"
};

// Initialise Firebase and export the Realtime Database instance
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
