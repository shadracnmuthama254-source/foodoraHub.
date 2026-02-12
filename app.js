// app.js - Main application logic for FoodoraHub frontend

// API base URL - Change to your deployed backend URL if not local
const API_BASE = 'http://localhost:5000/api';

// Global variables for user state
let currentUser = null;
let token = localStorage.getItem('token');

// DOM elements
const content = document.getElementById('content');
const authLinks = document.getElementById('auth-links');
const userInfo = document.getElementById('user-info');
const userName = document.getElementById('user-name');

// Initialize app on load
document.addEventListener('DOMContentLoaded', () => {
  if (token) {
    // Verify token and set user
    fetch(`${API_BASE}/auth/verify`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => {
      if (data.user) {
        currentUser = data.user;
        showUserInfo();
        showHome();
      } else {
        logout();
      }
    })
    .catch(() => logout());
  } else {
    showHome();
  }
});

// Show home page
function showHome() {
  content.innerHTML = `
    <section class="hero">
      <h2>Welcome to FoodoraHub</h2>
      <p>Order delicious food and beverages from your favorite vendors.</p>
      <button onclick="showFood('Food')">Browse Food</button>
      <button onclick="showFood('Beverage')">Browse Beverages</button>
    </section>
  `;
}

// Show user info in nav
function showUserInfo() {
  authLinks.style.display = 'none';
  userInfo.style.display = 'block';
  userName.textContent = currentUser.name;
  if (currentUser.role === 'vendor' || currentUser.role === 'admin') {
    // Add dashboard link
    userInfo.innerHTML += ` | <a href="#" onclick="showDashboard()">Dashboard</a>`;
  }
}

// Logout function
function logout() {
  localStorage.removeItem('token');
  token = null;
  currentUser = null;
  authLinks.style.display = 'block';
  userInfo.style.display = 'none';
  showHome();
}

// Utility function to make authenticated requests
function apiRequest(url, options = {}) {
  options.headers = {
    ...options.headers,
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
  return fetch(url, options);
}