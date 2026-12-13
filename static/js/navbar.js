document.addEventListener('DOMContentLoaded', function () {
    const navDiv = document.querySelector('.nav');

    if (navDiv) {
        if (window.USER && window.USER.isAuthenticated) {
            if (window.USER.role === "Admin") {
                navDiv.innerHTML = `
                    <a href="/">Home</a> |
                    <a href="/jobs/">Jobs</a> |
                    <a href="/search-results/">Search</a> |
                    <a href="/add-job/">Add Job</a> |
                    <a href="/admin-jobs/">Manage Jobs</a> |
                    <a href="/#About">About</a> |
                    <a href="/#Contact">Contact Us</a> |
                    <a href="/logout/" id="logoutBtn">Logout</a>
                `;
            } else {
                navDiv.innerHTML = `
                    <a href="/">Home</a> |
                    <a href="/jobs/">Jobs</a> |
                    <a href="/search-results/">Search</a> |
                    <a href="/applied-jobs/">Applied Jobs</a> |
                    <a href="/#About">About</a> |
                    <a href="/#Contact">Contact Us</a> |
                    <a href="/logout/" id="logoutBtn">Logout</a>
                `;
            }
        } else {
            navDiv.innerHTML = `
                <a href="/">Home</a> |
                <a href="/login/">Login</a> |
                <a href="/signup/">Sign Up</a> |
                <a href="/#About">About</a> |
                <a href="/#Contact">Contact Us</a>
            `;
        }
    }
});

// navbar scroll effect
window.addEventListener("scroll", function () {
    const header = document.querySelector(".header");
    if (header) {
        if (window.scrollY > 10) {
            header.classList.add("stuck");
        } else {
            header.classList.remove("stuck");
        }
    }
});