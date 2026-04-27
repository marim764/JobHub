function getJobs() {
  return JSON.parse(localStorage.getItem("jobs")) || [];
}



function saveJobs(jobs) {
  localStorage.setItem("jobs", JSON.stringify(jobs));
}

function renderAdminJobs() {
  const container = document.getElementById("adminJobsContainer");
  if (!container) return;

  const jobs = getJobs();
  container.innerHTML = "";

  jobs.forEach(job => {
    container.innerHTML += `
      <tr>
        <td>${job.title}</td>
        <td>${job.company}</td>
        <td>${job.status}</td>
       <td>
          <button class="btn-edit" onclick="goToEditPage(${job.id})">Edit</button>
          <button class="btn-danger" onclick="deleteJob(${job.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function addJob(event) {
  event.preventDefault();

  const jobs = getJobs();

  const newJob = {
    id: Date.now(),
    title: document.getElementById("job_title").value,
    company: document.getElementById("company_name").value,
    location: document.getElementById("location").value,
    type: document.getElementById("job_type").value,
    salary: Number(document.getElementById("salary").value),
    status: document.getElementById("job_status").value,
    experience: Number(document.getElementById("experience").value),
    description: document.getElementById("description").value,
    requirements: document.getElementById("requirements").value,
    applicationUrl: document.getElementById("job_link").value
  };

  jobs.push(newJob);
  saveJobs(jobs);

  alert("Job added successfully");
  window.location.href = "Admin_Job_List.html";
}

// Delete function

let jobToDeleteId = null; 

function deleteJob(id) {
    jobToDeleteId = id; 
    const modal = document.getElementById("deleteModal");
    if (modal) {
        modal.style.display = "flex"; 
    }
}

function initModalLogic() {
    const modal = document.getElementById("deleteModal");
    const confirmBtn = document.getElementById("confirmDeleteBtn");
    const cancelBtn = document.getElementById("cancelDeleteBtn");

    if (!modal || !confirmBtn || !cancelBtn) return;

    cancelBtn.onclick = function() {
        modal.style.display = "none";
        jobToDeleteId = null;
    };

    confirmBtn.onclick = function() {
        if (!jobToDeleteId) return;

        let jobs = JSON.parse(localStorage.getItem("jobs")) || [];
        jobs = jobs.filter(job => job.id !== jobToDeleteId);
        localStorage.setItem("jobs", JSON.stringify(jobs));

        let appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];
        appliedJobs = appliedJobs.map(app => {
            if (app.jobId === jobToDeleteId) {
                return { ...app, applyStatus: "Closed" };
            }
            return app;
        });
        localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));

        modal.style.display = "none";
        jobToDeleteId = null;
        alert("Job deleted successfully.");
        renderAdminJobs(); 
    };

    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
            jobToDeleteId = null;
        }
    };
  }
  
//-----------

document.addEventListener("DOMContentLoaded", function() {
    initModalLogic();
});

function goToEditPage(id) {
  window.location.href = `Edit_Job.html?id=${id}`;
}

function loadJobDataForEdit() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));
  if (!id) return;

  const jobs = getJobs();
  const job = jobs.find(j => j.id === id);
  if (!job) return;

  document.getElementById("job_id").value = job.id;
  document.getElementById("job_title").value = job.title;
  document.getElementById("company_name").value = job.company;
  document.getElementById("location").value = job.location;
  document.getElementById("job_type").value = job.type;
  document.getElementById("job_link").value = job.applicationUrl;
  document.getElementById("salary").value = job.salary;
  document.getElementById("job_status").value = job.status;
  document.getElementById("experience").value = job.experience;
  document.getElementById("description").value = job.description;
  document.getElementById("requirements").value = job.requirements;
}

function updateJob(event) {
  event.preventDefault();

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));

  const jobs = getJobs();
  const index = jobs.findIndex(job => job.id === id);

  if (index === -1) return;

  jobs[index] = {
    id: id,
    title: document.getElementById("job_title").value,
    company: document.getElementById("company_name").value,
    location: document.getElementById("location").value,
    type: document.getElementById("job_type").value,
    salary: Number(document.getElementById("salary").value),
    status: document.getElementById("job_status").value,
    experience: Number(document.getElementById("experience").value),
    description: document.getElementById("description").value,
    requirements: document.getElementById("requirements").value,
    applicationUrl: document.getElementById("job_link").value
  };

  saveJobs(jobs);

  alert("Job updated successfully");
  window.location.href = "Admin_Job_List.html";
}



renderAdminJobs();
loadJobDataForEdit();