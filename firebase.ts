import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDk8_6G-JWBoTxJfc5GXRhtF_7UMQry3vo",
  authDomain: "chatapp-e1351.firebaseapp.com",
  projectId: "chatapp-e1351",
  storageBucket: "chatapp-e1351.firebasestorage.app",
  messagingSenderId: "615587264500",
  appId: "1:615587264500:web:1cb68858e62dafc68d6ba1",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const messagesCollection = collection(db, "messages");

export { addDoc, serverTimestamp, query, orderBy, onSnapshot };