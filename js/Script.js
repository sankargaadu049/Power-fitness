
// POWER FITNESS JAVASCRIPT

// Welcome message
console.log("Welcome to Power Fitness!");

// Mobile menu functionality
const menuButton = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

if (menuButton && navbar) {
    menuButton.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });
}

// Close menu after clicking a link
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});

