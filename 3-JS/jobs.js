function getJobs() {
  return JSON.parse(localStorage.getItem("jobs")) || [];
}

function viewDetails(id) {
  window.location.href = `Job_details.html?id=${id}`;
}

function renderJobs() {
  const container = document.getElementById("jobsContainer");
  if (!container) return;

  const jobs = getJobs();
  container.innerHTML = "";

  jobs.forEach(job => {
    container.innerHTML += `
      <article class="job-card">
        <h3 class="job-title">${job.title}</h3>
        <p class="job-info">${job.company} - ${job.location}</p>
        <p class="job-type">${job.type}</p>

        ${
          job.applicationUrl
            ? `<a href="${job.applicationUrl}" target="_self" title="apply now" class="apply-btn">Apply Now</a>`
            : `<button onclick="goToApplyForm(${job.id})" class="apply-btn">Apply Now</button>`
        }
        &nbsp;
        <button onclick="viewDetails(${job.id})" class="secondary-btn">View Details</button>
        <hr>
      </article>
    `;
  });
}

function renderJobDetails() {
  const container = document.getElementById("jobDetailsContainer");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));

  const jobs = getJobs();
  const job = jobs.find(j => j.id === id);

  if (!job) {
    container.innerHTML = "<p>Job not found.</p>";
    return;
  }

  container.innerHTML = `
    <div class="job-card">
      <h2 class="job-title">${job.title}</h2>
      <p class="job-info">${job.company} • ${job.location} • ${job.type}</p>

      <h3>Job Description</h3>
      <p class="description">${job.description}</p>

      <h3>Requirements</h3>
      <p>${job.requirements}</p>

      <p><strong>Salary:</strong> ${job.salary}</p>
      <p><strong>Status:</strong> ${job.status}</p>
      <p><strong>Experience:</strong> ${job.experience} years</p>

      ${
        job.applicationUrl
          ? `<a href="${job.applicationUrl}" target="_self" class="apply-btn">Apply on Site</a>`
          : `<button onclick="goToApplyForm(${job.id})" class="apply-btn">Apply Now</button>`
      }

      <a href="job-list.html" class="secondary-btn">Back to Jobs</a>
    </div>
  `;
}

// Check if user is logged in and render appropriate buttons
document.addEventListener('click', function(e) {
    const target = e.target.closest('.apply-btn');

    if (target && target.tagName === 'A') {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (isLoggedIn !== 'true' || !currentUser) {
            e.preventDefault(); 
            alert("You must log in first to apply for this job!");
            window.location.href = "Login.html";
            return;
        }
        if (currentUser.role === "Admin") {
            e.preventDefault(); 
            alert("Admins cannot apply for jobs! This feature is for Job Seekers only.");
            return;
        }
    }
});

renderJobs();
renderJobDetails();