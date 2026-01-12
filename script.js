import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

/* ======================
   Firebase Config
====================== */
const firebaseConfig = {
  apiKey: "AIzaSyCzjU5OrzBS6wDilec3Dj4YnLgc7-dBsvQ",
  authDomain: "esp32-control-7c820.firebaseapp.com",
  databaseURL: "https://esp32-control-7c820-default-rtdb.firebaseio.com",
  projectId: "esp32-control-7c820",
  storageBucket: "esp32-control-7c820.firebasestorage.app",
  messagingSenderId: "1093698520834",
  appId: "1:1093698520834:web:407c26ccdf799bab3f641b"
};

// Init Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const ledRef = ref(db, "led");

/* ======================
   Existing JS (UNCHANGED LOGIC)
====================== */
document.addEventListener('DOMContentLoaded', () => {

  // --- Login credentials ---
  const LOGIN_CREDENTIALS = {
    username: 'admin',
    password: '123'
  };

  // --- DOM Elements ---
  const loginContainer = document.getElementById('login-container');
  const dashboardContainer = document.getElementById('dashboard-container');
  const loginForm = document.getElementById('login-form');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const errorMessage = document.getElementById('error-message');

  const toggleBtn = document.getElementById('toggle-btn');
  const statusText = document.getElementById('status-text');
  const deviceCard = document.querySelector('.device-card');
  const logoutBtn = document.getElementById('logout-btn');

  /* ========= LOGIN ========= */
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (
      usernameInput.value === LOGIN_CREDENTIALS.username &&
      passwordInput.value === LOGIN_CREDENTIALS.password
    ) {
      errorMessage.classList.add('hidden');
      loginContainer.classList.add('hidden');
      dashboardContainer.classList.remove('hidden');
    } else {
      errorMessage.classList.remove('hidden');
    }
  });

  /* ========= TOGGLE → FIREBASE WRITE ========= */
  toggleBtn.addEventListener('click', () => {
    const isActive = toggleBtn.classList.toggle('active');
    set(ledRef, isActive ? 1 : 0); // 🔥 Firebase write
  });

  /* ========= FIREBASE → UI READ ========= */
  onValue(ledRef, (snapshot) => {
    const value = snapshot.val();

    if (value === 1) {
      toggleBtn.classList.add('active');
      statusText.textContent = 'ON';
      deviceCard.classList.add('on');
    } else {
      toggleBtn.classList.remove('active');
      statusText.textContent = 'OFF';
      deviceCard.classList.remove('on');
    }
  });

  /* ========= LOGOUT ========= */
  logoutBtn.addEventListener('click', () => location.reload());

});
