// update navbar based on login status
document.addEventListener('DOMContentLoaded', function() 
{
    const navDiv = document.querySelector('.nav'); 
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (navDiv)
    {
    // If the user is logged in and is an admin, show admin-specific links
        if (isLoggedIn === 'true' && currentUser)
        {
            if (currentUser.role === "Admin") 
            {
                navDiv.innerHTML = `
                    <a href="home.html">Home</a> |
                    <a href="job-list.html">Jobs</a> |
                    <a href="search.html">Search</a> |
                    <a href="Add_Job.html">Add Job</a> |
                    <a href="Admin_Job_List.html">Manage Jobs</a> |
                    <a href="home.html#About">About</a> |
                    <a href="home.html#Contact">Contact Us</a>
                    <a href="#" id="logoutBtn" style="color: red;">Logout</a>
                `;
            }
        // If the user is logged in and is a regular user, show user-specific links
            else if (currentUser.role === "User") 
            {
                navDiv.innerHTML = `
                    <a href="home.html">Home</a> |
                    <a href="job-list.html">Jobs</a> |
                    <a href="search.html">Search</a> |
                    <a href="Applied_jobs.html">Applied Jobs</a> |
                    <a href="home.html#About">About</a> |
                    <a href="home.html#Contact">Contact Us</a> |
                    <a href="#" id="logoutBtn">Logout</a>
                `;
            }

            // Action for logout button
            const logoutBtn = document.getElementById('logoutBtn');
            if (logoutBtn) 
            {
                logoutBtn.addEventListener('click', function(e) 
                {
                    e.preventDefault();
                    const confirmLogout = confirm("Are you sure you want to log out?");
                    if (confirmLogout) 
                    {
                        localStorage.removeItem('isLoggedIn');
                        localStorage.removeItem('currentUser');
                        alert("Logged out successfully!");
                        window.location.href = "home.html"; 
                    }
                });
            }
        }
        else 
        {
            navDiv.innerHTML = `
                <a href="home.html">Home</a> |
                <a href="job-list.html">Jobs</a> |
                <a href="search.html">Search</a> |
                <a href="Login.html">Login</a> |
                <a href="sign-up.html">Sign Up</a> |
                <a href="home.html#About">About</a> |
                <a href="home.html#Contact">Contact Us</a> 
            `;
        }
    }
});

// nav bar update 
window.addEventListener("scroll", function() {
    const header = document.querySelector(".header");
    if (header) {

        if (window.scrollY > 10) {
            header.classList.add("stuck");
        } else {
            
            header.classList.remove("stuck");
        }
    }
});