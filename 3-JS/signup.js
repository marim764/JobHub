// The admin ID field is only relevant if the user selects the "Admin" role.
const roleUser = document.getElementById('roleUser');
const roleAdmin = document.getElementById('roleAdmin');
const adminIdContainer = document.getElementById('adminIdContainer');

if (roleAdmin) {
    roleAdmin.addEventListener('click', function() {
        adminIdContainer.style.display = 'block';
    });
}
if (roleUser) {
    roleUser.addEventListener('click', function() {
        adminIdContainer.style.display = 'none';
    });
}

//===========signup form handling============
const signupForm = document.getElementById('signupForm');

if (signupForm) 
{
        signupForm.addEventListener('submit', function(e)
    {
        e.preventDefault();
        //get values from form
        const emailVal = document.getElementById('email').value;
        const passVal = document.getElementById('password').value;
        const confirmVal = document.getElementById('confirmPassword').value;
        const roleVal = document.querySelector('input[name="role"]:checked').value;
        const adminIdVal = document.getElementById('adminId') ? document.getElementById('adminId').value : "";
        
        //check if passwords match
        if (passVal !== confirmVal) {
            alert("Passwords do not match!");
            return;
        }

        //check if admin role is selected and admin ID is provided
        if (roleVal === "Admin" && adminIdVal === "") {
            alert("Admins must enter their Admin ID!");
            return;
        }

        //check if email is already registered
        let usersList = JSON.parse(localStorage.getItem('myUsers')) || [];
        const emailExists = usersList.some(u => u.email === emailVal);

        if (emailExists) 
        {
            alert("This email is already registered!");
            return;
        }

        // If all validations pass, save the new user to localStorage
        const newUser = 
        {
            email: emailVal,
            password: passVal,
            role: roleVal,
            adminId: adminIdVal
        };

        usersList.push(newUser);
        localStorage.setItem('myUsers', JSON.stringify(usersList));
        
        alert("Account Created Successfully!");
        window.location.href = "../1-HTML/login.html";
    });
}

