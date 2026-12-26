
import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import { onAuthStateChanged } from
    "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const volunteerForm = document.getElementById("volunteerForm");

function getCurrentUser() {
    return new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            unsubscribe();
            resolve(user);
        });
    });
}

if (volunteerForm) {
    volunteerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        try {
            const user = await getCurrentUser();

            if (!user) {
                alert("Please login before registering as a volunteer.");
                window.location.href = "login.html";
                return;
            }

            const volunteer = {
                userId: user.uid,
                name: document.getElementById("volunteerName").value.trim(),
                email: document.getElementById("volunteerEmail").value.trim(),
                phone: document.getElementById("volunteerPhone").value.trim(),
                city: document.getElementById("volunteerCity").value.trim(),
                role: document.getElementById("volunteerRole").value,
                createdAt: serverTimestamp()
            };

            await addDoc(collection(db, "volunteers"), volunteer);

            alert("Volunteer registration successful! Thank you for joining BloodLink.");

            volunteerForm.reset();
            document.getElementById("volunteerModal").style.display = "none";

        } catch (error) {
            console.error("Volunteer registration error:", error);
            alert("Registration failed: " + error.message);
        }
    });
}
