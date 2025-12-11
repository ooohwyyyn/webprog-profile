document.addEventListener("DOMContentLoaded", () => {

    const themeBtn = document.getElementById("themeBtn");
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeBtn.textContent = "Light Mode";
        } else {
            themeBtn.textContent = "Toggle Dark Mode";
        }
    });

    const editJobBtn = document.getElementById("editJobBtn");
    const jobTitle = document.querySelector(".job-title");

    editJobBtn.addEventListener("click", () => {
        const newTitle = prompt("Enter your new job title:");
        if (newTitle && newTitle.trim() !== "") {
            jobTitle.textContent = newTitle;
        }
    });

    const toggleSkillsBtn = document.getElementById("toggleSkillsBtn");
    const skillsSection = document.getElementById("skillsSection");

    toggleSkillsBtn.addEventListener("click", () => {
        if (skillsSection.style.display === "none") {
            skillsSection.style.display = "block";
            toggleSkillsBtn.textContent = "Hide Skills";
        } else {
            skillsSection.style.display = "none";
            toggleSkillsBtn.textContent = "Show Skills";
        }
    });

    const msgBox = document.getElementById("msgBox");
    const counter = document.getElementById("counter");

    msgBox.addEventListener("keyup", () => {
        const max = msgBox.getAttribute("maxlength");
        const used = msgBox.value.length;
        counter.textContent = max - used;
    });

    const sendBtn = document.getElementById("sendBtn");
    const nameField = document.getElementById("nameField");
    const emailField = document.getElementById("emailField");

    sendBtn.addEventListener("click", () => {
        if (nameField.value.trim() === "" || emailField.value.trim() === "") {
            alert("Please fill in both Name and Email.");
            return false;
        }
        alert("Form submitted successfully!");
    });

    const dateDisplay = document.getElementById("dateDisplay");
    const today = new Date();
    dateDisplay.textContent = today.toDateString();

    const quoteBtn = document.getElementById("quoteBtn");
    const quoteDisplay = document.getElementById("quoteDisplay");

    const quotes = [
        "Keep pushing forward.",
        "Believe in yourself!",
        "Every day is a new opportunity.",
        "Stay positive and strong.",
        "Success begins with action."
    ];

    quoteBtn.addEventListener("click", () => {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        quoteDisplay.textContent = randomQuote;
    });

});
