
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

// Contact form demo
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    formMessage.textContent =
        "Thanks! This is a demo form. No message was actually sent.";

    contactForm.reset();
});

// Scroll animations
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(function(section) {
    observer.observe(section);
});


