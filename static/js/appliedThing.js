function getAppliedJobs() {
  return JSON.parse(localStorage.getItem("appliedJobs")) || [];
}

function goToApplyForm(jobId) {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  if (!window.USER || !window.USER.isAuthenticated) {
    alert("You must log in first to apply for this job!");
    window.location.href = "/login/";
    return;
}

  if (currentUser.role === "Admin") {
    alert("Admins cannot apply for jobs! This feature is for Job Seekers only.");
    return; 
  }

  localStorage.setItem("selectedJobId", jobId);
  
  const selectedJobId = Number(localStorage.getItem("selectedJobId"));
  const jobs = getJobs();
  const selectedJob = jobs.find(job => job.id === selectedJobId);
  let appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];

  const alreadyApplied = appliedJobs.find(job => job.jobId === selectedJobId);

  if (alreadyApplied) {
    alert("You already applied");
    return;
  }

  window.location.href = "/application-form/";
}

function applyForm(event) {
  if (event) event.preventDefault();

  const firstName = document.getElementById("First_name").value;
  const lastName = document.getElementById("last_name").value;
  const age = document.getElementById("age").value;
  const yearExperience = document.getElementById("year_experience").value;
  const describeSelf = document.getElementById("descripe_self").value;
  const notes = document.getElementById("notes").value;

  const selectedJobId = Number(localStorage.getItem("selectedJobId"));
  const jobs = getJobs();
  const selectedJob = jobs.find(job => job.id === selectedJobId);

  if (!selectedJob) {
    alert("Job not found");
    return;
  }

  let appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];
  const alreadyApplied = appliedJobs.find(job => job.jobId === selectedJobId);

  if (alreadyApplied) {
    alert("You already applied");
    return;
  }

  const newApplication = {
    id: Date.now(),
    jobId: selectedJob.id, 
    companyName: selectedJob.company,
    jobTitle: selectedJob.title,
    appliedDate: new Date().toLocaleDateString(),

    firstName,
    lastName,
    age,
    yearExperience,
    describeSelf,
    notes,

    applyStatus: "Pending"
  };
   
  appliedJobs.push(newApplication);
  localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));

  alert("Applied successfully");
  window.location.href = "/applied-jobs/";
}

function renderAppliedJobs() {
  const container = document.getElementById("appliedJobsContainer");
  if (!container) return;

  const appliedJobs = getAppliedJobs();
  container.innerHTML = "";

  if (appliedJobs.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="5">No applied jobs yet</td>
      </tr>
    `;
    return;
  }

  appliedJobs.forEach(job => {
    container.innerHTML += `
      <tr class="table-row">
        <td>${job.companyName}</td>
        <td>${job.jobTitle}</td>
        <td>${job.appliedDate}</td>
        <td>${job.applyStatus}</td>
        <td>
          <a href="/job-details/?id=${job.jobId}" class="secondary-btn">View Details</a>
        </td>
      </tr>
    `;
  });
}

document.addEventListener("DOMContentLoaded", function() {
  renderAppliedJobs();
});