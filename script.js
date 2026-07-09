const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");
const linkedinInput = document.getElementById("linkedin");
const githubInput = document.getElementById("github");
const summaryInput = document.getElementById("summary");

const previewName = document.getElementById("previewName");
const previewEmail = document.getElementById("previewEmail");
const previewPhone = document.getElementById("previewPhone");
const previewAddress = document.getElementById("previewAddress");
const previewLinks = document.getElementById("previewLinks");
const previewSummary = document.getElementById("previewSummary");

const previewSkills = document.getElementById("previewSkills");
const previewEducation = document.getElementById("previewEducation");
const previewExperience = document.getElementById("previewExperience");

const educationContainer = document.getElementById("educationContainer");
const experienceContainer = document.getElementById("experienceContainer");

const addProjectBtn =document.getElementById("addProject");

const projectContainer =document.getElementById("projectContainer");

const previewProjects =document.getElementById("previewProjects");
const addEducationBtn = document.getElementById("addEducation");
const addExperienceBtn = document.getElementById("addExperience");

const progressBar = document.getElementById("progressBar");

const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");


function updatePersonalInfo() {

    previewName.textContent = nameInput.value || "Your Name";

    previewEmail.textContent =  emailInput.value || "example@email.com";
    previewPhone.textContent = phoneInput.value || "+91 XXXXX XXXXX";

    previewAddress.textContent =  addressInput.value || "Address";

    previewLinks.textContent = `${linkedinInput.value} ${linkedinInput.value && githubInput.value ? "|" : ""} ${githubInput.value}`;
    previewSummary.textContent = summaryInput.value || "Your profile summary will appear here.";

    updateProgress();
}


nameInput.addEventListener("input", updatePersonalInfo);
emailInput.addEventListener("input", updatePersonalInfo);
phoneInput.addEventListener("input", updatePersonalInfo);
addressInput.addEventListener("input", updatePersonalInfo);
linkedinInput.addEventListener("input", updatePersonalInfo);
githubInput.addEventListener("input", updatePersonalInfo);
summaryInput.addEventListener("input", updatePersonalInfo);

const skillCheckboxes =
document.querySelectorAll(".skills-grid input");

skillCheckboxes.forEach(skill => {
   skill.addEventListener("change", updateSkills);

});

function updateSkills() {

    previewSkills.innerHTML = "";
    skillCheckboxes.forEach(skill => {

        if(skill.checked){

            const tag = document.createElement("span");
           tag.classList.add("skill-tag");
            tag.textContent = skill.value;
            previewSkills.appendChild(tag);
        }

    });

    updateProgress();

}

addEducationBtn.addEventListener("click", addEducation);

function addEducation(){
    const div = document.createElement("div");

    div.className = "education-item";
    div.innerHTML = `

        <input
        type="text"
        class="college"
        placeholder="College Name">

        <input
        type="text"
        class="degree"
        placeholder="Degree">

        <input
        type="text"
        class="branch"
        placeholder="Branch">

        <input
        type="text"
        class="year"
        placeholder="Year">

        <button
        class="remove-btn">
        Remove
        </button>

    `;

    educationContainer.appendChild(div);

    updateEducation();

    div.querySelectorAll("input")
    .forEach(input=>{

        input.addEventListener(
            "input",
            updateEducation
        );

    });

    div.querySelector(".remove-btn")
    .addEventListener("click",()=>{

        div.remove();
        updateEducation();

    });

}

function updateEducation(){

    previewEducation.innerHTML="";

    document.querySelectorAll(".education-item")
    .forEach(item=>{

        const college = item.querySelector(".college").value;
        const degree =  item.querySelector(".degree").value;

        const branch =  item.querySelector(".branch").value;
        const year = item.querySelector(".year").value;

        if( college || degree || branch || year)
            {
            const card =
            document.createElement("div");
            card.className =
            "education-card";
            card.innerHTML=`
            <h3>${college}</h3>
            <p>
            ${degree}
            ${branch}
            </p>
            <p>${year}</p>

            `;

            previewEducation.appendChild(card);

        }

    });

    updateProgress();

}


addProjectBtn.addEventListener("click", addProject);

function addProject(){

    const div = document.createElement("div");
    div.className = "project-item";

    div.innerHTML = `

        <input
        type="text"
        class="projectName"
        placeholder="Project Name">

        <input
        type="text"
        class="projectTech"
        placeholder="Technologies Used">

        <textarea
        class="projectDesc"
        rows="3"
        placeholder="Project Description"></textarea>

        <button
        class="remove-btn">
        Remove
        </button>

    `;

    projectContainer.appendChild(div);

    div.querySelectorAll("input,textarea")
    .forEach(input=>{

        input.addEventListener(
            "input",
            updateProjects
        );

    });

    div.querySelector(".remove-btn")
    .addEventListener("click",()=>{

        div.remove();

        updateProjects();

    });

    updateProjects();

}

function updateProjects(){
    previewProjects.innerHTML="";

    document.querySelectorAll(".project-item")
    .forEach(item=>{

        const name =  item.querySelector(".projectName").value;
        const tech = item.querySelector(".projectTech").value;
        const desc =  item.querySelector(".projectDesc").value;

        if(name || tech || desc){

            const card =
            document.createElement("div");

            card.className =
            "project-card";

            card.innerHTML = `
                <h3>${name}</h3>
                <p><strong>${tech}</strong></p>
                <p>${desc}</p>

            `;
            previewProjects.appendChild(card);

        }

    });
    updateProgress();

}

addExperienceBtn.addEventListener("click", addExperience);
function addExperience() {

    const div = document.createElement("div");
    div.className = "experience-item";
    div.innerHTML = `

        <input type="text" class="company" placeholder="Company Name">

        <input
            type="text"
            class="job"
            placeholder="Job Title">

        <input
            type="text"
            class="duration"
            placeholder="Duration (e.g. Jan 2024 - Dec 2024)">

        <textarea class="description"  rows="3" placeholder="Job Description"></textarea>
        <button  class="remove-btn" type="button">  Remove </button>
        `;

     experienceContainer.appendChild(div);

    div.querySelectorAll("input, textarea").forEach(input => {
       input.addEventListener("input", updateExperience);

    });

    div.querySelector(".remove-btn")
        .addEventListener("click", () => {
            div.remove();
            updateExperience();

        });

    updateExperience();
}

function updateExperience() {
    previewExperience.innerHTML = "";
    document.querySelectorAll(".experience-item").forEach(item => {

        const company = item.querySelector(".company").value;
        const job =  item.querySelector(".job").value;

        const duration =  item.querySelector(".duration").value;
        const description =  item.querySelector(".description").value;

        if ( company ||  job || duration || description )
         {
            const card =
                document.createElement("div");

            card.className =
                "experience-card";

            card.innerHTML = `
                <h3>${job}</h3>
                <p><strong>${company}</strong></p>
                <p>${duration}</p>
               <p>${description}</p>

            `;

            previewExperience.appendChild(card);

        }

    });

    updateProgress();
}


function updateProgress() {

    let totalFields = 8;
    let completed = 0;
    if (nameInput.value.trim() !== "")
        completed++;

    if (emailInput.value.trim() !== "")
        completed++;
    if (phoneInput.value.trim() !== "")
        completed++;
    if (summaryInput.value.trim() !== "")
        completed++;

    if (document.querySelectorAll(".skill-tag").length > 0)
        completed++;
    if (previewEducation.children.length > 0)
        completed++;
    if(previewProjects.children.length > 0)
        completed++;

    if (previewExperience.children.length > 0)
        completed++;

    let percentage =

        (completed / totalFields) * 100;

    progressBar.style.width = percentage + "%";
}


clearBtn.addEventListener("click", clearForm);

function clearForm() {

    document.querySelectorAll("input").forEach(input => {

        if (input.type === "checkbox") {
            input.checked = false;

        } else {

            input.value = "";
        }

    });

    document.querySelectorAll("textarea")
        .forEach(textarea => {
            textarea.value = "";

        });

    educationContainer.innerHTML = "";
    experienceContainer.innerHTML = "";

    previewEducation.innerHTML = "";
    previewExperience.innerHTML = "";
    projectContainer.innerHTML = "";

    previewProjects.innerHTML = "";
    previewSkills.innerHTML = "";
    progressBar.style.width = "0%";
    previewName.textContent =
        "Your Name";
    previewEmail.textContent =
        "example@email.com";
    previewPhone.textContent =
        "+91 XXXXX XXXXX";
    previewAddress.textContent =
        "Address";
    previewLinks.textContent =
        "";
    previewSummary.textContent =
        "Your profile summary will appear here.";

}

// DOWNLOAD PDF

downloadBtn.addEventListener("click", () => {
    window.print();
});

// INITIALIZE

addEducation();

addProject();

addExperience();

updatePersonalInfo();
updateSkills();
updateEducation();
updateExperience();
updateProgress();

updateProjects();