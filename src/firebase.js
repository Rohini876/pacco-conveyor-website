import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBl_nmKbB0I3vI70cYW5iq0STy3Vd74TQI",
  authDomain: "pacco-conveyor.firebaseapp.com",
  projectId: "pacco-conveyor",
  storageBucket: "pacco-conveyor.firebasestorage.app",
  messagingSenderId: "484869972698",
  appId: "1:484869972698:web:0854606593fce26c48bbe3",
  measurementId: "G-XB77W20FQW"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
