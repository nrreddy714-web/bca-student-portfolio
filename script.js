
/* ==========================================
   NARENDRA REDDY - PORTFOLIO JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.getElementById("navMenu");

    if (menuBtn && navMenu) {
        menuBtn.addEventListener("click", function () {
            const isOpen = navMenu.classList.toggle("show");

            menuBtn.textContent = isOpen ? "✕" : "☰";
            menuBtn.setAttribute("aria-expanded", String(isOpen));
            menuBtn.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        navMenu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navMenu.classList.remove("show");
                menuBtn.textContent = "☰";
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.setAttribute("aria-label", "Open navigation menu");
            });
        });

        document.addEventListener("click", function (event) {
            if (
                navMenu.classList.contains("show") &&
                !navMenu.contains(event.target) &&
                !menuBtn.contains(event.target)
            ) {
                navMenu.classList.remove("show");
                menuBtn.textContent = "☰";
                menuBtn.setAttribute("aria-expanded", "false");
            }
        });
    }

    // DARK AND LIGHT THEME
    const themeBtn = document.getElementById("themeBtn");

    function applyTheme(theme) {
        document.body.classList.toggle("light-mode", theme === "light");

        if (themeBtn) {
            themeBtn.textContent = theme === "light" ? "☾" : "☀";
            themeBtn.setAttribute(
                "aria-label",
                theme === "light" ? "Switch to dark theme" : "Switch to light theme"
            );
        }
    }

    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    } catch (error) {
        savedTheme = "dark";
    }

    applyTheme(savedTheme);

    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            const newTheme = document.body.classList.contains("light-mode")
                ? "dark"
                : "light";

            applyTheme(newTheme);

            try {
                localStorage.setItem("portfolio-theme", newTheme);
            } catch (error) {
                // Theme still works for the current page session.
            }
        });
    }

    // CURRENT YEAR
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // BACK TO TOP
    const topBtn = document.getElementById("topBtn");

    function updateTopButton() {
        if (topBtn) {
            topBtn.classList.toggle("show", window.scrollY > 350);
        }
    }

    window.addEventListener("scroll", updateTopButton, { passive: true });
    updateTopButton();

    if (topBtn) {
        topBtn.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });
    }

    // ANIMATED SKILL BARS
    const skillBars = document.querySelectorAll(".bar span");

    if ("IntersectionObserver" in window) {
        const skillObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        const width = entry.target.getAttribute("data-width");

                        if (width) {
                            entry.target.style.width = width;
                        }

                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.4
            }
        );

        skillBars.forEach(function (bar) {
            skillObserver.observe(bar);
        });
    } else {
        skillBars.forEach(function (bar) {
            bar.style.width = bar.getAttribute("data-width") || "0%";
        });
    }

});
