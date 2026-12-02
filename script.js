// MOBILE MENU
const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// CLOSE MENU AFTER CLICK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// SCROLL ANIMATION
const sections = document.querySelectorAll(".section");

sections.forEach(section => {
    section.classList.add("reveal");
});

function revealOnScroll() {
    sections.forEach(section => {
        const windowHeight = window.innerHeight;
        const elementTop = section.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* =========================
   DARK MODE / LIGHT MODE
========================= */

const themeToggle = document.getElementById("themeToggle");

// Mengambil tema yang tersimpan
const savedTheme = localStorage.getItem("portfolio-theme");

// Mengatur tema awal
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
} else {
    themeToggle.textContent = "🌙";
}

// Fungsi mengganti tema
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        themeToggle.textContent = "☀️";
        localStorage.setItem("portfolio-theme", "dark");
    } else {
        themeToggle.textContent = "🌙";
        localStorage.setItem("portfolio-theme", "light");
    }
});
