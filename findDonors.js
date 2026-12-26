
import { auth, db } from "./firebase.js";

import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import { onAuthStateChanged } from
    "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const findDonorForm = document.getElementById("findDonorForm");
const resultsArea = document.getElementById("donorResults");

function getCurrentUser() {
    return new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            unsubscribe();
            resolve(user);
        });
    });
}

if (findDonorForm) {
    findDonorForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const bloodGroup = document.getElementById("searchBloodGroup").value.trim();

const city = document.getElementById("searchCity").value.trim();

console.log("Blood group selected:", bloodGroup);
console.log("City entered:", city);
if (!bloodGroup || !city) {
    alert("Please select a blood group and enter a city.");
    return;
}
            console.log("Searching blood group:", bloodGroup);
console.log("Searching city:", city);

        resultsArea.textContent = "Searching donors...";

        try {
            const user = await getCurrentUser();

            if (!user) {
                alert("Please login to search donors.");
                window.location.href = "login.html";
                return;
            }

            const donorsQuery = query(
                collection(db, "donors"),
                where("bloodGroup", "==", bloodGroup),
                where("city", "==", city)
            );

            const snapshot = await getDocs(donorsQuery);

            resultsArea.innerHTML = "";

            if (snapshot.empty) {
                resultsArea.textContent = "No matching donors found.";
                return;
            }

            const heading = document.createElement("h3");
            heading.textContent = "Matching Donors";
            resultsArea.appendChild(heading);

            snapshot.forEach((documentSnapshot) => {
                const donor = documentSnapshot.data();
                console.log("Donor data from Firestore:", donor);

                const card = document.createElement("div");
                card.className = "donor-card";

                const name = document.createElement("h4");
                name.textContent = donor.name;

                const group = document.createElement("p");
                group.textContent = "Blood Group: " + donor.bloodGroup;

                const donorCity = document.createElement("p");
                donorCity.textContent = "City: " + donor.city;

                const contact = document.createElement("button");
                contact.className = "call-btn";
                contact.textContent = "Contact Donor";

                contact.addEventListener("click", () => {
                    alert("Contact feature coming soon!");
                });

                card.append(name, group, donorCity, contact);
                resultsArea.appendChild(card);
            });

        } catch (error) {
            console.error("Donor search error:", error);
            resultsArea.textContent = "Unable to search donors: " + error.message;
        }
    });
}
