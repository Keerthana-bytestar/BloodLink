
import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import { onAuthStateChanged } from
    "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const emergencyForm = document.getElementById("emergencyForm");

function getCurrentUser() {
    return new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            unsubscribe();
            resolve(user);
        });
    });
}

if (emergencyForm) {
    emergencyForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        try {
            const user = await getCurrentUser();

            if (!user) {
                alert("Please login before submitting an emergency request.");
                window.location.href = "login.html";
                return;
            }

            const request = {
                userId: user.uid,
                patientName: document.getElementById("patientName").value.trim(),
                bloodGroup: document.getElementById("requiredBloodGroup").value,
                hospital: document.getElementById("hospitalName").value.trim(),
                city: document.getElementById("emergencyCity").value.trim(),
                phone: document.getElementById("emergencyPhone").value.trim(),
                status: "Pending",
                createdAt: serverTimestamp()
            };

            await addDoc(collection(db, "emergencyRequests"), request);

            alert("Emergency request saved successfully!");

            emergencyForm.reset();
            document.getElementById("emergencyModal").style.display = "none";

        } catch (error) {
            console.error("Emergency request error:", error);
            alert("Request failed: " + error.message);
        }
    });
}
