// Show admin ID field only when Admin role is selected
const roleUser = document.getElementById('roleUser');
const roleAdmin = document.getElementById('roleAdmin');
const adminIdContainer = document.getElementById('adminIdContainer');
const adminId = document.getElementById('adminId');

if (roleAdmin) {
  roleAdmin.addEventListener('click', function () {
    adminIdContainer.style.display = 'block';
    adminId.required = true;
  });
}

if (roleUser) {
  roleUser.addEventListener('click', function () {
    adminIdContainer.style.display = 'none';
    adminId.required = false;
    adminId.value = "";
  });
}

// Signup form validation only
const signupForm = document.getElementById('signupForm');

if (signupForm) {
  signupForm.addEventListener('submit', function (e) {
    const passVal = document.getElementById('password').value;
    const confirmVal = document.getElementById('confirmPassword').value;
    const roleChecked = document.querySelector('input[name="role"]:checked');
    const adminIdVal = adminId ? adminId.value.trim() : "";

    if (passVal !== confirmVal) {
      e.preventDefault();
      alert("Passwords do not match!");
      return;
    }

    if (roleChecked && roleChecked.value === "Admin" && adminIdVal === "") {
      e.preventDefault();
      alert("Admins must enter their Admin ID!");
      return;
    }
  });
}