import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

export const firebaseConfig = {
  apiKey: "AIzaSyAbtKP2CkEYjIlxtGsVlQcm2FgXThZAXck",
  authDomain: "piku-gen.firebaseapp.com",
  databaseURL: "https://piku-gen-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "piku-gen",
  storageBucket: "piku-gen.firebasestorage.app",
  messagingSenderId: "656504383768",
  appId: "1:656504383768:web:d53f36397e13044401966d",
  measurementId: "G-N0MZEN5NSX"
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);
export { getToken, onMessage };
