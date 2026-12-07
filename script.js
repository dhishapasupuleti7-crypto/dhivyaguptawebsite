// Mobile navigation menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });
}

// Contact form status check using syllabus features only
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const clearFormBtn = document.getElementById("clearFormBtn");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function () {
        const nameInput = document.getElementById("parentName");
        const emailInput = document.getElementById("emailAddress");
        const phoneInput = document.getElementById("phoneNumber");
        const subjectInput = document.getElementById("gradeSubject");
        const messageInput = document.getElementById("messageText");

        const nameValue = nameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const phoneValue = phoneInput.value.trim();
        const subjectValue = subjectInput.value.trim();
        const messageValue = messageInput.value.trim();

        if (nameValue.length < 2 || emailValue.indexOf("@") === -1 || phoneValue.length < 7 || subjectValue.length < 3 || messageValue.length < 5) {
            formStatus.textContent = "Please fill in all required fields with valid details.";
        } else {
            formStatus.textContent = "Form details checked. Submitting your inquiry...";
        }
    });
}

if (clearFormBtn && contactForm && formStatus) {
    clearFormBtn.addEventListener("click", function () {
        contactForm.reset();
        formStatus.textContent = "Form cleared.";
    });
}