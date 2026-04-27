// Function to get jobs from localStorage (same logic as your admin.js/jobs.js)
function getJobs() {
    return JSON.parse(localStorage.getItem("jobs")) || [];
}

function searchByTitle() {
    const title = document.getElementById('titleInput').value.toLowerCase();
    if (title) {
        window.location.href = `search-reults.html?job_title=${encodeURIComponent(title)}`;
    }
}

function searchByExp() {
    const exp = document.getElementById('expInput').value;
    if (exp) {
        window.location.href = `search-reults.html?experience=${exp}`;
    }
}

function renderSearchResults() {
    const container = document.getElementById("searchResultsContainer");
    if (!container) return; 
    const params = new URLSearchParams(window.location.search);
    const queryTitle = params.get('job_title')?.toLowerCase();
    const queryExp = params.get('experience');

    
    if (document.getElementById('displayTitle')) {
        document.getElementById('displayTitle').value = queryTitle || "Any Title";
    }
    if (document.getElementById('displayExp')) {
        document.getElementById('displayExp').value = queryExp ? `${queryExp} Years` : "Any Experience";
    }

    const allJobs = getJobs();
    
    
    const filteredJobs = allJobs.filter(job => {
        if (queryTitle) {
            return job.title.toLowerCase().includes(queryTitle);
        }
        if (queryExp) {
            
            return job.experience <= Number(queryExp);
        }
        return true;
    });

    container.innerHTML = "";
    if (filteredJobs.length === 0) {
        container.innerHTML = "<p>No jobs found matching your criteria.</p>";
        return;
    }

    filteredJobs.forEach(job => {
        container.innerHTML += `
            <section class="card">
                <h3>${job.title}</h3>
                <p>${job.company} - ${job.location}</p>
                <p>Experience Required: ${job.experience} years</p>
                
                <button onclick="viewDetails(${job.id})" class="apply-btn">View & Apply</button>
            </section>
        `;
    });
}

window.onload = renderSearchResults;

function viewDetails(id) {
    window.location.href = `Job_details.html?id=${id}`;
}