import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDAMUGUAgzTVQ9PUuY9V86jqg_zphy1lfo",
    authDomain: "fir-integration-d1e3a.firebaseapp.com",
    projectId: "fir-integration-d1e3a",
    storageBucket: "fir-integration-d1e3a.appspot.com",
    messagingSenderId: "906174965641",
    appId: "1:906174965641:web:519846325e5bab6c8f6358",
    measurementId: "G-TXVDF7RM02",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);