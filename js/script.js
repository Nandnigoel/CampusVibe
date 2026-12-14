document.addEventListener("DOMContentLoaded", () => {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach((link) => {
        if (link.getAttribute("href") === currentPage) {
            link.style.color = "#a78bfa";
            link.style.fontWeight = "bold";
        }
    });

    const filterButtons = document.querySelectorAll(".filter-btn");
    const eventCards = document.querySelectorAll(".event-card[data-category]");

    if (filterButtons.length > 0 && eventCards.length > 0) {
        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                filterButtons.forEach((btn) => btn.classList.remove("active"));
                button.classList.add("active");

                const selectedCategory = button.getAttribute("data-category");

                eventCards.forEach((card) => {
                    const cardCategory = card.getAttribute("data-category");
                    if (selectedCategory === "all" || cardCategory === selectedCategory) {
                        card.style.display = "block";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }

    const registrationForm = document.getElementById("registrationForm");
    if (registrationForm) {
        registrationForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const fullName = document.getElementById("fullName").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const selectedEvent = document.getElementById("eventSelect").value;
            const formMessage = document.getElementById("formMessage");

            const phonePattern = /^[0-9]{10}$/;
            if (!phonePattern.test(phone)) {
                formMessage.style.color = "#dc2626";
                formMessage.textContent = "Please enter a valid 10-digit mobile number.";
                return;
            }

            formMessage.style.color = "#15803d";
            formMessage.textContent = `Thank you, ${fullName}! You are registered for ${selectedEvent}.`;
            registrationForm.reset();
        });
    }

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const contactName = document.getElementById("contactName").value.trim();
            const contactFormMessage = document.getElementById("contactFormMessage");

            contactFormMessage.style.color = "#15803d";
            contactFormMessage.textContent = `Thanks, ${contactName}! Your message has been sent to the CampusVibe team.`;
            contactForm.reset();
        });
    }
});