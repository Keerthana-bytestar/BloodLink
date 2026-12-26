import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const donorForm = document.getElementById("donorForm");

if (donorForm) {
    donorForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const user = auth.currentUser;

        if (!user) {
            alert("Please login before registering as a donor.");
            window.location.href = "login.html";
            return;
        }

        const donor = {
            userId: user.uid,
            name: document.getElementById("donorName").value.trim(),
            email: document.getElementById("donorEmail").value.trim(),
            phone: document.getElementById("donorPhone").value.trim(),
            bloodGroup: document.getElementById("donorBloodGroup").value,
            city: document.getElementById("donorCity").value.trim(),
            createdAt: serverTimestamp()
        };

        try {
            await addDoc(collection(db, "donors"), donor);

            alert("Donor registration successful!");

            donorForm.reset();
            document.getElementById("registrationModal").style.display = "none";

        } catch (error) {
            alert("Registration failed: " + error.message);
        }
    });
}