/* ─── STUDIO NESTORA INTERACTIVITY SYSTEM ─── */

document.addEventListener("DOMContentLoaded", () => {
    // 1. SELECTING CORE ELEMENTS
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const header = document.querySelector(".main-header");

    // 2. MOBILE HAMBURGER MENU INTERACTIVITY
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            // Toggle the visibility class on nav-links
            navLinks.classList.toggle("mobile-active");
            
            // UI Affordance Change: Change ☰ icon to ✕ when menu is open
            if (navLinks.classList.contains("mobile-active")) {
                menuToggle.innerHTML = "✕";
                menuToggle.setAttribute("aria-label", "Close Navigation Menu");
            } else {
                menuToggle.innerHTML = "☰";
                menuToggle.setAttribute("aria-label", "Open Navigation Menu");
            }
        });

        // Close mobile menu automatically when any single link is clicked
        const links = navLinks.querySelectorAll("a");
        links.forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("mobile-active");
                menuToggle.innerHTML = "☰";
            });
        });
    }

    // 3. SMART SCROLL NAVIGATION EFFECT (Digital Craftsmanship Feature)
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("header-scrolled");
        } else {
            header.classList.remove("header-scrolled");
        }
    });
});