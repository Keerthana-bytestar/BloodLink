
import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// Navbar elements
const loginLink = document.getElementById("loginLink");
const signupLink = document.getElementById("signupLink");
const profileButton = document.getElementById("profileButton");
const navUserName = document.getElementById("navUserName");

// Profile popup elements
const profileModal = document.getElementById("profileModal");
const closeProfile = document.getElementById("closeProfile");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const logoutButton = document.getElementById("logoutButton");

// Check login status
onAuthStateChanged(auth, async function(user) {

    if (user) {
        // User is logged in
        
        loginLink.style.display = "none";
        signupLink.style.display = "none";
        profileButton.style.display = "inline-block";

        
const name = user.displayName || "My Profile";

        navUserName.textContent = name;
        profileName.textContent = name;
        profileEmail.textContent = user.email || "Not available";

    } else {
        // User is logged out
        loginLink.style.display = "inline";
        signupLink.style.display = "inline";
        profileButton.style.display = "none";

        profileModal.style.display = "none";
    }
});

// Open profile popup
profileButton.addEventListener("click", function() {
    profileModal.style.display = "flex";
});

// Close profile popup
closeProfile.addEventListener("click", function() {
    profileModal.style.display = "none";
});

// Close popup when clicking outside
profileModal.addEventListener("click", function(event) {
    if (event.target === profileModal) {
        profileModal.style.display = "none";
    }
});

// Logout
logoutButton.addEventListener("click", async function() {
    try {
        await signOut(auth);
        alert("You have logged out successfully!");
        profileModal.style.display = "none";
    } catch (error) {
        alert("Logout failed: " + error.message);
    }
});
