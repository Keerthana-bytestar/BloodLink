
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBI7F7mWYsQLMHLejFOctMVF2PT5gh0aD4",
    authDomain: "bloodlink-734ef.firebaseapp.com",
    projectId: "bloodlink-734ef",
    storageBucket: "bloodlink-734ef.firebasestorage.app",
    messagingSenderId: "483430514925",
    appId: "1:483430514925:web:dfe8ef552de041beacccce4"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
