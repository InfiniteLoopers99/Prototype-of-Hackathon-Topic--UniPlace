// This JavaScript file handles all functionality for UniPlace website
// Written in simple code for beginners to understand
// This file is used by all HTML pages

// Function to show the login form modal
function showLoginForm() {
    // Find the login modal element by its ID
    const loginModal = document.getElementById('login-modal');
    // Check if modal exists (only on homepage)
    if (loginModal) {
        // Remove the display none to show the modal
        loginModal.style.display = 'flex';
    }
}

// Function to hide the login form modal
function hideLoginForm() {
    // Find the login modal element by its ID
    const loginModal = document.getElementById('login-modal');
    // Check if modal exists (only on homepage)
    if (loginModal) {
        // Set display to none to hide the modal
        loginModal.style.display = 'none';
    }
}

// Function to handle form submission when user clicks login
function handleLogin(event) {
    // Prevent the form from submitting normally
    event.preventDefault();

    // Get the selected role from the dropdown
    const roleSelect = document.getElementById('role-select');
    const selectedRole = roleSelect.value;

    // Get email and password (for demonstration purposes)
    const emailInput = document.getElementById('email-input');
    const passwordInput = document.getElementById('password-input');

    // Check if all fields are filled
    if (!emailInput.value || !passwordInput.value || !selectedRole) {
        alert('Please fill in all fields');
        return;
    }

    // Redirect to appropriate dashboard based on role
    if (selectedRole === 'student') {
        // Go to student dashboard page
        window.location.href = 'student-dashboard.html';
    } else if (selectedRole === 'mentor') {
        // Go to mentor dashboard page
        window.location.href = 'mentor-dashboard.html';
    } else if (selectedRole === 'placement') {
        // Go to placement cell dashboard page
        window.location.href = 'placement-dashboard.html';
    } else if (selectedRole === 'admin') {
        // Go to admin dashboard page
        window.location.href = 'admin-dashboard.html';
    }
}

// Function to go back to homepage from any dashboard
function goToHome() {
    window.location.href = "index.html";
}

// Function to handle apply button clicks on student dashboard
function applyForInternship() {
    alert("Application submitted successfully!");
}

// Function to approve student application on mentor dashboard
function approveApplication() {
    alert("Application approved successfully!");
}

// Function to reject student application on mentor dashboard
function rejectApplication() {
    alert("Application rejected!");
}

// Function to add new internship on placement dashboard
function addInternship() {
    alert("New internship added successfully!");
}

// Function to manage students on admin dashboard
function manageStudents() {
    alert("Student management feature coming soon!");
}

// Function to manage mentors on admin dashboard
function manageMentors() {
    alert("Mentor management feature coming soon!");
}

// Function to manage companies on admin dashboard
function manageCompanies() {
    alert("Company management feature coming soon!");
}

// Function to view reports on admin dashboard
function viewReport() {
    alert("Report viewing feature coming soon!");
}

// Function to close modal when user clicks outside of it
window.onclick = function(event) {
    const loginModal = document.getElementById('login-modal');
    // If modal exists and user clicks on the dark background, close the modal
    if (loginModal && event.target === loginModal) {
        hideLoginForm();
    }
}

// Wait for page to load before running code
document.addEventListener('DOMContentLoaded', function() {
    // Add event listener to login form if it exists
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});