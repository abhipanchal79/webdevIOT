document.addEventListener('DOMContentLoaded', () => {
    // --- Configuration ---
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

    // --- Login Logic ---
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent form submission refresh

        const username = usernameInput.value;
        const password = passwordInput.value;

        if (username === LOGIN_CREDENTIALS.username && password === LOGIN_CREDENTIALS.password) {
            // Successful Login
            errorMessage.classList.add('hidden');
            loginContainer.classList.add('hidden');
            dashboardContainer.classList.remove('hidden');
        } else {
            // Failed Login
            errorMessage.classList.remove('hidden');
            // Shake animation for visual feedback (optional)
            const loginBox = document.querySelector('.login-box');
            loginBox.style.animation = 'shake 0.5s';
            setTimeout(() => loginBox.style.animation = 'none', 500);
        }
    });

    // --- Toggle Button Logic ---
    toggleBtn.addEventListener('click', () => {
        // Toggle the 'active' class on the button itself
        toggleBtn.classList.toggle('active');

        // Check if active class is present to update status
        const isActive = toggleBtn.classList.contains('active');

        if (isActive) {
            statusText.textContent = 'ON';
            deviceCard.classList.add('on'); // For icon color change
            console.log('Device turned ON');
        } else {
            statusText.textContent = 'OFF';
            deviceCard.classList.remove('on'); // For icon color change
            console.log('Device turned OFF');
        }
    });

    // --- Logout Logic ---
    logoutBtn.addEventListener('click', () => {
        location.reload(); // Simple reload to "logout"
    });
});
