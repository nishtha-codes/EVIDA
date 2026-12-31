// EVIDA - NAVIGATION

const getStartedBtn = document.getElementById("getStartedBtn");
const buildProfileBtn = document.getElementById("buildProfileBtn");

function openProfileForm() {
    document.getElementById("profile").scrollIntoView({
        behavior: "smooth"
    });
}

getStartedBtn.addEventListener("click", openProfileForm);
buildProfileBtn.addEventListener("click", openProfileForm);


// EVIDA - PROFILE FORM

const profileForm = document.getElementById("profileForm");
const profileResult = document.getElementById("profileResult");
const resultMessage = document.getElementById("resultMessage");
const profileDetails = document.getElementById("profileDetails");
// SAFELY DISPLAY USER INPUT

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];
    });
}
profileForm.addEventListener("submit", function(event) {

    event.preventDefault();
const profile = {
    fullName: document.getElementById("fullName").value.trim(),

    education: document.getElementById("education").value.trim(),

    skills: document.getElementById("skills").value
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== ""),
        interests: document.getElementById("interests").value
    .split(",")
    .map(interest => interest.trim())
    .filter(interest => interest !== ""),

    github: document.getElementById("github").value.trim(),

    projectName: document.getElementById("projectName").value.trim(),

    projectDescription: document.getElementById("projectDescription").value.trim(),

    technologies: document.getElementById("technologies").value
        .split(",")
        .map(tech => tech.trim())
        .filter(tech => tech !== ""),

    project: document.getElementById("project").value.trim()
};

    localStorage.setItem(
        "EVIDAProfile",
        JSON.stringify(profile)
    );
    fetch("http://127.0.0.1:5000/api/profile", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(profile)
})
.then(response => {
    console.log("POST Status:", response.status);

    return response.json();
})
.then(data => {
    console.log("Backend response:", data);

    loadSavedProfiles();
})
.catch(error => {
    console.error("Backend connection failed:", error);
});


  resultMessage.textContent =
    `Your profile for ${profile.fullName} has been saved in this browser.`;

profileDetails.innerHTML = `
    <div class="saved-profile">

        <h3>Personal Information</h3>

        <p><strong>Name:</strong> ${escapeHTML(profile.fullName)}</p>
        <p><strong>Education:</strong> ${escapeHTML(profile.education)}</p>
        <p><strong>Skills:</strong> ${(profile.skills || []).map(escapeHTML).join(", ")}</p>
        <p><strong>Career Interests:</strong> ${(profile.interests || []).map(escapeHTML).join(", ") || "Not provided"}</p>
        <p><strong>GitHub:</strong> ${profile.github ? escapeHTML(profile.github) : "Not provided"}</p>

        <h3>Project Evidence</h3>

        <p><strong>Project:</strong> ${escapeHTML(profile.projectName || "Not provided")}</p>
        <p><strong>Description:</strong> ${escapeHTML(profile.projectDescription || "Not provided")}</p>
        <p><strong>Technologies:</strong> ${(profile.technologies || []).map(escapeHTML).join(", ") || "Not provided"}</p>
        <p><strong>Repository:</strong> ${profile.project ? escapeHTML(profile.project) : "Not provided"}</p>

    </div>
`;
profileResult.hidden = false;

profileResult.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
});

});
// LOAD SAVED PROFILE WHEN PAGE OPENS

function loadSavedProfile() {

    const savedProfile = localStorage.getItem("EVIDAProfile");

    if (!savedProfile) return;

    const profile = JSON.parse(savedProfile);

    resultMessage.textContent =
        `Your profile for ${profile.fullName} has been saved in this browser.`;

    profileDetails.innerHTML = `
        <div class="saved-profile">

            <h3>Personal Information</h3>

            <p><strong>Name:</strong> ${escapeHTML(profile.fullName)}</p>

            <p><strong>Education:</strong> ${escapeHTML(profile.education)}</p>

            <p><strong>Skills:</strong> ${(profile.skills || []).map(escapeHTML).join(", ")}</p>

            <p><strong>GitHub:</strong> ${profile.github ? escapeHTML(profile.github) : "Not provided"}</p>

            <h3>Project Evidence</h3>

            <p><strong>Project Name:</strong> ${escapeHTML(profile.projectName || "Not provided")}</p>

            <p><strong>Description:</strong> ${escapeHTML(profile.projectDescription || "Not provided")}</p>

            <p><strong>Technologies:</strong> ${(profile.technologies || []).map(escapeHTML).join(", ") || "Not provided"}</p>

            <p><strong>Repository:</strong> ${profile.project ? escapeHTML(profile.project) : "Not provided"}</p>

        </div>
    `;

    profileResult.hidden = false;
}

loadSavedProfile();
// EDIT EXISTING PROFILE

const editProfileBtn = document.getElementById("editProfileBtn");

editProfileBtn.addEventListener("click", function() {

    const savedProfile = JSON.parse(
        localStorage.getItem("EVIDAProfile")
    );

    if (!savedProfile) return;

    document.getElementById("fullName").value = savedProfile.fullName;

    document.getElementById("education").value = savedProfile.education;

    document.getElementById("skills").value =
        savedProfile.skills.join(", ");
    document.getElementById("interests").value =
    (savedProfile.interests || []).join(", ");   

    document.getElementById("github").value = savedProfile.github;

    document.getElementById("project").value = savedProfile.project;
    document.getElementById("projectName").value =
    savedProfile.projectName || "";

document.getElementById("projectDescription").value =
    savedProfile.projectDescription || "";

document.getElementById("technologies").value =
    (savedProfile.technologies || []).join(", ");

    document.getElementById("profile").scrollIntoView({
        behavior: "smooth"
    });

});
// DELETE PROFILE

const deleteProfileBtn = document.getElementById("deleteProfileBtn");

deleteProfileBtn.addEventListener("click", function() {

    const confirmDelete = confirm(
        "Are you sure you want to delete your profile?"
    );

    if (!confirmDelete) return;

    localStorage.removeItem("EVIDAProfile");

    profileResult.hidden = true;

    profileForm.reset();

    alert("Your profile has been deleted successfully.");

});
// Career Path & Internship Matcher


const findCareersBtn = document.getElementById("findCareersBtn");
const careerResults = document.getElementById("careerResults");
findCareersBtn.addEventListener("click", function () {

    const savedProfile = localStorage.getItem("EVIDAProfile");

    if (!savedProfile) {
        careerResults.hidden = false;
        careerResults.innerHTML = `
            <p>Please create your profile first to explore career paths.</p>
        `;
        return;
    }

    const profile = JSON.parse(savedProfile);

    // Get the skills entered in the student's profile
    const studentSkills = (profile.skills || []).map(skill =>
        skill.trim().toLowerCase()
    );
    const studentInterests = (profile.interests || []).map(interest =>
    interest.trim().toLowerCase()
);

    // Compare student skills with each career role
   const matchedCareers = careerDatabase.map(role => {

        const matchedSkills = role.skills.filter(skill =>
            studentSkills.includes(skill.toLowerCase())
        );

        const missingSkills = role.skills.filter(skill =>
            !studentSkills.includes(skill.toLowerCase())
        );
        const matchedInterests = (role.interests || []).filter(interest =>
    studentInterests.includes(interest.toLowerCase())
);
const interestMatchPercentage = role.interests.length > 0
    ? Math.round(
        (matchedInterests.length / role.interests.length) * 100
      )
    : 0;

        const matchPercentage = Math.round(
            (matchedSkills.length / role.skills.length) * 100
        );

        return {
    ...role,
    matchedSkills,
    missingSkills,
    matchedInterests,
    matchPercentage,
    interestMatchPercentage
};

    });

    // Sort careers from highest to lowest skill match
    const currentSkillMatches = matchedCareers.filter(role =>
    role.matchPercentage > 0
);

const interestBasedMatches = matchedCareers.filter(role =>
    role.interestMatchPercentage > 0 &&
    role.matchPercentage === 0
);
const futurePossibilities = matchedCareers.filter(role =>
    role.matchPercentage === 0 &&
    role.interestMatchPercentage === 0
);
   matchedCareers.sort((a, b) => {
    const scoreA = a.matchPercentage + a.interestMatchPercentage;
    const scoreB = b.matchPercentage + b.interestMatchPercentage;

    return scoreB - scoreA;
});
    // Display career recommendations

careerResults.hidden = false;
function createCareerCards(careers) {
    if (careers.length === 0) {
        return "<p>No careers found in this category yet.</p>";
    }

    return careers.map(role => `
        <div class="career-card">
            <h3>${escapeHTML(role.title)}</h3>
            <p>${escapeHTML(role.description)}</p>

            <h4>Skill Match: ${role.matchPercentage}%</h4>
            <h4>Interest Match: ${role.interestMatchPercentage}%</h4>

            <p><strong>Skills You Have:</strong>
            ${role.matchedSkills.map(escapeHTML).join(", ") || "None yet"}</p>

            <p><strong>Matched Interests:</strong>
            ${role.matchedInterests.map(escapeHTML).join(", ") || "Explore this career"}</p>

            <p><strong>Skills to Develop:</strong>
            ${role.missingSkills.map(escapeHTML).join(", ") || "None"}</p>
            <p><strong>Career Industry:</strong> ${escapeHTML(role.industry)}</p>
            <p><strong>Entry-Level Exploration:</strong>
${role.entryLevel ? "Suitable to explore as a beginner" : "May require prior experience"}
</p>
<p><strong>Your Next Step:</strong>
${role.missingSkills.length > 0
    ? "Start learning " + role.missingSkills.slice(0, 2).map(escapeHTML).join(" and ")
    : "Build a project to demonstrate your skills"}
</p>
        </div>
    `).join("");
}
careerResults.innerHTML = `

    <div class="career-category">
        <h2>Current Skill Matches</h2>
        ${createCareerCards(currentSkillMatches)}
    </div>

    <div class="career-category">
        <h2>Interest-Based Matches</h2>
        ${createCareerCards(interestBasedMatches)}
    </div>

    <div class="career-category">
        <h2>Future Possibilities</h2>
        ${createCareerCards(futurePossibilities)}
    </div>

`;
 
});

// Retrieve saved profiles from MySQL
    function loadSavedProfiles() {
    fetch("http://127.0.0.1:5000/api/profiles")
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch profiles");
        }
        return response.json();
    })
    .then(data => {
    console.log("Saved EVIDA profiles:", data);

    const savedProfilesList = document.getElementById("savedProfilesList");

    if (data.length === 0) {
        savedProfilesList.innerHTML = "<p>No saved profiles yet.</p>";
        return;
    }

    savedProfilesList.innerHTML = data.map(profile => `
        <div class="saved-profile">
            <h3>${escapeHTML(profile.full_name || "")}</h3>
            <p><strong>Education:</strong> ${escapeHTML(profile.education || "")}</p>
            <p><strong>Skills:</strong> ${escapeHTML(profile.skills || "Not added")}</p>
            <p><strong>Interests:</strong> ${escapeHTML(profile.interests || "Not added")}</p>
            <p><strong>Project:</strong> ${escapeHTML(profile.project_name || "Not added")}</p>
            <p><strong>Technologies:</strong> ${escapeHTML(profile.technologies || "Not added")}</p>
        </div>
    `).join("");
})
    .catch(error => {
        console.error("Profile retrieval failed:", error);
    });}