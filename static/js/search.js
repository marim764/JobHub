// search.js

/**
 * Fetches jobs from the Django API based on current input values.
 * This is the core AJAX functionality for live search.
 */
async function fetchJobs() {
    const query = document.getElementById('titleInput')?.value || "";
    const location = document.getElementById('locationInput')?.value || "";
    const type = document.getElementById('typeInput')?.value || "";
    const exp = document.getElementById('expInput')?.value || "";

    const url = `/api/jobs/search/?q=${encodeURIComponent(query)}&location=${encodeURIComponent(location)}&type=${type}&min_exp=${exp}`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        renderJobs(data.jobs);
    } catch (error) {
        console.error("Error fetching jobs:", error);
    }
}

/**
 * Renders the list of jobs into the results container.
 */
function renderJobs(jobs) {
    const container = document.getElementById("searchResultsContainer");
    if (!container) return;

    container.innerHTML = "";

    if (jobs.length === 0) {
        container.innerHTML = "<p class='no-results'>No jobs found matching your criteria.</p>";
        return;
    }

    jobs.forEach(job => {
        const card = document.createElement("section");
        card.className = "card";
        card.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>${job.company}</strong> - ${job.location}</p>
            <p>Type: ${job.type} | Experience: ${job.experience} years</p>
            ${job.salary ? `<p>Salary: $${job.salary}</p>` : ""}
            <button onclick="viewDetails(${job.id})" class="apply-btn">View & Apply</button>
        `;
        container.appendChild(card);
    });
}

/**
 * Navigates to the job details page.
 */
function viewDetails(id) {
    window.location.href = `/job-details/${id}/`;
}


/**
 * Debounce function to limit API calls during live search.
 */
function debounce(func, timeout = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => { func.apply(this, args); }, timeout);
    };
}

// Attach event listeners for live search
document.addEventListener("DOMContentLoaded", function() {
    const titleInput = document.getElementById('titleInput');
    const locationInput = document.getElementById('locationInput');
    const typeInput = document.getElementById('typeInput');
    const expInput = document.getElementById('expInput');

    const debouncedFetch = debounce(fetchJobs);

    if (titleInput) titleInput.addEventListener('input', debouncedFetch);
    if (locationInput) locationInput.addEventListener('input', debouncedFetch);
    if (typeInput) typeInput.addEventListener('change', fetchJobs);
    if (expInput) expInput.addEventListener('input', debouncedFetch);

    // Initial fetch if we are on the search results page
    if (document.getElementById("searchResultsContainer")) {
        // If there are URL parameters (from a previous page redirect), use them
        const params = new URLSearchParams(window.location.search);
        if (titleInput && params.has('job_title')) titleInput.value = params.get('job_title');
        if (expInput && params.has('experience')) expInput.value = params.get('experience');
        if (titleInput && params.has('q')) titleInput.value = params.get('q');
        if (expInput && params.has('min_exp')) expInput.value = params.get('min_exp');
        
        fetchJobs();
    }
});

// For traditional search buttons (if they exist)
function searchByTitle() {
    fetchJobs();
}

function searchByExp() {
    fetchJobs();
}