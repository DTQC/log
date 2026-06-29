import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyDd7CXUL94OIZseZbLRrtgUSpIayLUveFg",
  authDomain: "log-in-and-log-out-a1d32.firebaseapp.com",
  projectId: "log-in-and-log-out-a1d32",
  storageBucket: "log-in-and-log-out-a1d32.firebasestorage.app",
  messagingSenderId: "84769459731",
  appId: "1:84769459731:web:10b9d75b7156b28f8af9e6",
  measurementId: "G-7M3SN3M2NT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// HTML Elements
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

const loginBox = document.getElementById("login-box");
const dashboard = document.getElementById("dashboard");

const email = document.getElementById("email");
const password = document.getElementById("password");

const userEmail = document.getElementById("userEmail");
const message = document.getElementById("message");

// Login
loginBtn.addEventListener("click", () => {

    signInWithEmailAndPassword(auth, email.value, password.value)
    .then((userCredential) => {

        message.innerHTML = "";
        alert("Login Successful!");

    })
    .catch((error) => {

        message.innerHTML = error.message;

    });

});

// Logout
logoutBtn.addEventListener("click", () => {

    signOut(auth)
    .then(() => {

        alert("Logged Out!");

    })
    .catch((error) => {

        alert(error.message);

    });

});

// Check Login State
onAuthStateChanged(auth, (user) => {

    if(user){

        loginBox.style.display = "none";
        dashboard.style.display = "block";
        userEmail.innerHTML = user.email;

    }else{

        loginBox.style.display = "block";
        dashboard.style.display = "none";

    }

});