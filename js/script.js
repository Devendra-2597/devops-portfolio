
/* =========================
   1. MOBILE NAVIGATION
========================= */

const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

// Create mobile menu button
const menuButton = document.createElement("button");

menuButton.textContent = "☰";
menuButton.className = "menu-button";
menuButton.setAttribute("aria-label", "Toggle navigation");
menuButton.setAttribute("aria-expanded", "false");

navbar.insertBefore(menuButton, navLinks);

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    });
});


/* =========================
   2. DYNAMIC TYPING EFFECT
========================= */

const typingElement = document.createElement("span");

typingElement.className = "typing-text";
typingElement.style.color = "#38bdf8";

const heroHeading = document.querySelector(".hero h2");

heroHeading.textContent = "";
heroHeading.appendChild(typingElement);

const roles = [
    "DevOps Engineer",
    "AWS Cloud Engineer",
    "Automation Engineer",
    "CI/CD Engineer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, characterIndex);

    let delay = deleting ? 60 : 100;

    if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        delay = 1500;
    }

    else if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 500;
    }

    setTimeout(typeEffect, delay);
}

typeEffect();


/* =========================
   3. AUTOMATIC COPYRIGHT YEAR
========================= */

const footer = document.querySelector("footer");

footer.innerHTML = `
    <p>&copy; ${new Date().getFullYear()}
    DevOps Engineer Portfolio. All rights reserved.</p>
`;


/* =========================
   4. SCROLL TO TOP BUTTON
========================= */

const topButton = document.createElement("button");

topButton.textContent = "↑";
topButton.className = "top-button";
topButton.setAttribute("aria-label", "Scroll to top");

document.body.appendChild(topButton);

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }

});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* =========================
   5. ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active-link");
        }

    });

});
