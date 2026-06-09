import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBUcYsbCcK-49JNXwpjpQ8ce2VZF0kZmkc",
  authDomain: "between-us-5d32c.firebaseapp.com",
  projectId: "between-us-5d32c",
  storageBucket: "between-us-5d32c.firebasestorage.app",
  messagingSenderId: "574020317866",
  appId: "1:574020317866:web:a9af1d2e318ebe6d83d6d3",
};

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
export const storage = getStorage(app);