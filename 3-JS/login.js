//===========login form handling============
const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get the entered email and password values
        const emailInput = document.getElementById('loginEmail').value;
        const passInput = document.getElementById('loginPassword').value;

        // Retrieve the list of users from localStorage
        let usersList = JSON.parse(localStorage.getItem('myUsers')) || [];

        // Check if the entered email and password match any user in the list
        const userFound = usersList.find(u => u.email === emailInput && u.password === passInput);
        if (userFound) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('currentUser', JSON.stringify(userFound));

            alert("Welcome back!");

            // Redirect to the home page after successful login
            window.location.href = "home.html"; 
        } else {
            alert("Wrong email or password!");
        }
    });
}