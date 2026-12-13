/**
 * Redirects to the application form.
 */
function goToApplyForm(id) {
    window.location.href = `/application-form/?job_id=${id}`;
}

// Admin/Seeker check for external links
document.addEventListener('click', function (e) {
    const target = e.target.closest('.apply-btn');
    if (target && target.tagName === 'A') {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || "{}");
        // Or if relying on window.USER:
        if (!window.USER || !window.USER.isAuthenticated) {
            e.preventDefault();
            alert("You must log in first to apply for this job!");
            window.location.href = "/login/";
            return;
        }
        if (window.USER.role === "Admin" || currentUser.role === "Admin") {
            e.preventDefault();
            alert("Admins cannot apply for jobs!");
            return;
        }

        <a href="/jobs/" class="secondary-btn">Back to Jobs</a>
      }});



/*document.addEventListener('click', function(e) {
  const target = e.target.closest('.apply-btn');

  if (target && target.tagName === 'A') {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (!window.USER || !window.USER.isAuthenticated) {
    alert("You must log in first to apply for this job!");
    window.location.href = "/login/";
    return;
}
    if (currentUser.role === "Admin") {
      e.preventDefault(); 
      alert("Admins cannot apply for jobs! This feature is for Job Seekers only.");
      return;
    }
  }
});*/

// REPLACE the entire click listener at the bottom with this:
document.addEventListener('click', function(e) {
  const target = e.target.closest('.apply-btn');

  if (target && target.tagName === 'A') {
    if (!window.USER || !window.USER.isAuthenticated) {
      alert("You must log in first to apply for this job!");
      window.location.href = "/login/";
      return;
    }
    if (window.USER.role === "Admin") {
      e.preventDefault();
      alert("Admins cannot apply for jobs! This feature is for Job Seekers only.");
      return;
    }
  }
});

document.addEventListener("DOMContentLoaded", function () {
    // Client-side rendering is disabled because we are using Django templates.
});