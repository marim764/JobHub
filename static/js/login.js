const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', function(e) {

    const emailInput = document.getElementById('loginEmail').value;
    const passInput = document.getElementById('loginPassword').value;

    if (emailInput === "" || passInput === "") {
      e.preventDefault();
      alert("Please fill all fields");
    }

  });
}