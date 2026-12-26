
import { auth } from "./firebase.js";
import {
    createUserWithEmailAndPassword,
signInWithEmailAndPassword,
updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// SIGNUP
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const inputs = signupForm.querySelectorAll("input");

        const name = inputs[0].value;
        const email = inputs[1].value;
        const password = inputs[2].value;
        const confirmPassword = inputs[3].value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const userCredential =
                await createUserWithEmailAndPassword(auth, email, password);
                await updateProfile(userCredential.user, {
    displayName: name
});

            alert("Welcome to BloodLink, " + name + "! Account created successfully.");

window.location.href = "index.html";

        } catch (error) {
            alert("Signup error: " + error.message);
        }
    });
}


// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const inputs = loginForm.querySelectorAll("input");

        const email = inputs[0].value;
        const password = inputs[1].value;

        try {
            await signInWithEmailAndPassword(auth, email, password);

           alert("Login successful! Welcome to BloodLink.");

window.location.href = "index.html";

        } catch (error) {
            alert("Login error: " + error.message);
        }
    });
}
