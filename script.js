// Dark and light mode
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    themeToggle.innerHTML = document.body.classList.contains("light")
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';

    lucide.createIcons();
});

// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Typing animation
const words = [
    "AI & Data Science Student",
    "Aspiring Software Developer",
    "Web Development Enthusiast"
];

let wordIndex = 0;

function changeText() {
    const typing = document.getElementById("typing");

    typing.style.opacity = 0;

    setTimeout(() => {
        wordIndex = (wordIndex + 1) % words.length;
        typing.textContent = words[wordIndex];
        typing.style.opacity = 1;
    }, 400);
}

setInterval(changeText, 2500);