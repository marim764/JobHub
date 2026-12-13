const defaultJobs = [
  {
    id: 1,
    title: "Freelance Journal Selection and Pre Submission Peer Reviewer",
    company: "Editage (CACTUS)",
    location: "Remote",
    type: "Full Time",
    salary: 12000,
    status: "Open",
    experience: 3,
    description: "Review academic manuscripts and provide feedback before submission.",
    requirements: "Experience as reviewer or editor, 10+ published papers, PhD or MD.",
    applicationUrl: "https://www.linkedin.com/jobs/collections/recommended/?currentJobId=4352658113"
  },
  {
    id: 2,
    title: "Videographer",
    company: "dubizzle Egypt",
    location: "Egypt",
    type: "Full Time",
    salary: 5000,
    status: "Open",
    experience: 2,
    description: "Manage full video production process including shooting and editing.",
    requirements: "1-2 years experience, Adobe tools skills, creative mindset.",
    applicationUrl: "https://www.linkedin.com/jobs/collections/easy-apply/?currentJobId=4375211207&discover=true"
  },
  {
    id: 3,
    title: "Arabic Voice Actor",
    company: "Mercor",
    location: "Remote",
    type: "Contract",
    salary: 7000,
    status: "Open",
    experience: 1,
    description: "Record high-quality Arabic audio for AI training.",
    requirements: "Fluent Arabic and English, recording setup, voice acting experience.",
    applicationUrl: "https://www.linkedin.com/jobs/collections/recommended/?currentJobId=4384160552"
  }
];

if (!localStorage.getItem("jobs")) {
  localStorage.setItem("jobs", JSON.stringify(defaultJobs));
}


