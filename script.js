// Rewritten interactions & animations (original behavior preserved)
// Safe, original structure

// Simple typing effect
const typingPhrases = [
    "Web Developer | EditKaro.in",
    "Vault of Codes — Assignment 4",
    "Photo • Video • Color Grading"
];
let tIndex = 0, charIndex = 0, forward = true;
const typingEl = document.getElementById("typing");
const cursorEl = document.querySelector(".cursor");

function typeLoop() {
    const current = typingPhrases[tIndex];
    if (forward) {
        charIndex++;
        typingEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) { forward = false; setTimeout(typeLoop, 900); return; }
    } else {
        charIndex--;
        typingEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) { forward = true; tIndex = (tIndex + 1) % typingPhrases.length; setTimeout(typeLoop, 300); return; }
    }
    setTimeout(typeLoop, 60);
}
document.addEventListener("DOMContentLoaded", () => {
    typeLoop();
    document.getElementById("year").textContent = new Date().getFullYear();
});

// GSAP reveal animations
document.addEventListener("DOMContentLoaded", () => {
    if (window.gsap) {
        gsap.registerPlugin(ScrollTrigger);
        gsap.from(".hero-title", { y: 20, opacity: 0, duration: 0.9, ease: "power3.out" });
        gsap.from(".hero-sub", { y: 20, opacity: 0, duration: 0.9, delay: 0.15 });
        gsap.utils.toArray(".service, .portfolio-item, .about-media, .skill").forEach((el, i) => {
            gsap.from(el, {
                y: 30,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.08,
                scrollTrigger: { trigger: el, start: "top 85%" }
            });
        });
    }
});

// Mobile menu
const hamburger = document.getElementById("hamburger");
const mobilePanel = document.getElementById("mobile-panel");
const mobileClose = document.getElementById("mobile-close");
hamburger?.addEventListener("click", () => {
    mobilePanel.style.transform = "translateX(0)";
    mobilePanel.setAttribute("aria-hidden", "false");
});
mobileClose?.addEventListener("click", () => {
    mobilePanel.style.transform = "";
    mobilePanel.setAttribute("aria-hidden", "true");
});
document.querySelectorAll(".mobile-link").forEach(a => a.addEventListener("click", () => {
    mobilePanel.style.transform = "";
    mobilePanel.setAttribute("aria-hidden", "true");
}));

// Portfolio filters & modal
const filters = document.querySelectorAll(".filter");
const items = document.querySelectorAll(".portfolio-item");
filters.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".filter.active")?.classList.remove("active");
        btn.classList.add("active");
        const cat = btn.dataset.cat;
        items.forEach(it => {
            it.style.display = (cat === "all" || it.dataset.cat === cat) ? "" : "none";
        });
    });
});

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalClose = document.getElementById("modal-close");

document.querySelectorAll(".portfolio-item").forEach(card => {
    card.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = card.querySelector("img").src;
        modalTitle.textContent = card.querySelector("h4").textContent;
        modalDesc.textContent = card.dataset.desc || "No description available.";
        modal.setAttribute("aria-hidden", "false");
    });
});

modalClose.addEventListener("click", () => {
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
});
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
        modal.setAttribute("aria-hidden", "true");
    }
});

// Progress bar animation
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".progress").forEach(p => {
        const val = p.dataset.value || 0;
        const span = p.querySelector("span");
        setTimeout(() => span.style.width = val + "%", 400);
    });
});

// Contact form simple handler (no real sending)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector("button");
        btn.textContent = "Sending...";
        setTimeout(() => {
            btn.textContent = "Send Message";
            alert("Message simulated (replace with your form endpoint).");
            contactForm.reset();
        }, 900);
    });
}
