// =====================================================
// BCA STUDENT PORTFOLIO - MAIN SCRIPT
// =====================================================


// =====================================================
// ELEMENTS
// =====================================================

const menuBtn =
    document.getElementById("menuBtn");

const navMenu =
    document.getElementById("navMenu");

const topBtn =
    document.getElementById("topBtn");

const themeBtn =
    document.getElementById("themeBtn");


// =====================================================
// MOBILE MENU
// =====================================================

if (menuBtn && navMenu) {

    menuBtn.addEventListener(
        "click",
        function () {

            navMenu.classList.toggle(
                "show"
            );

            const isOpen =
                navMenu.classList.contains(
                    "show"
                );

            menuBtn.textContent =
                isOpen
                    ? "✕"
                    : "☰";

            menuBtn.setAttribute(
                "aria-label",
                isOpen
                    ? "Close menu"
                    : "Open menu"
            );

        }
    );


    // Close menu after clicking a link

    document
        .querySelectorAll(
            "#navMenu a"
        )
        .forEach(
            function (link) {

                link.addEventListener(
                    "click",
                    function () {

                        navMenu.classList.remove(
                            "show"
                        );

                        menuBtn.textContent =
                            "☰";

                        menuBtn.setAttribute(
                            "aria-label",
                            "Open menu"
                        );

                    }
                );

            }
        );

}


// =====================================================
// BACK TO TOP BUTTON
// =====================================================

function updateTopButton() {

    if (!topBtn) {
        return;
    }

    if (
        window.scrollY >
        400
    ) {

        topBtn.style.display =
            "flex";

    }

    else {

        topBtn.style.display =
            "none";

    }

}


window.addEventListener(
    "scroll",
    updateTopButton
);


if (topBtn) {

    topBtn.addEventListener(
        "click",
        function () {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


// =====================================================
// CURRENT YEAR
// =====================================================

const yearElement =
    document.getElementById(
        "year"
    );


if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


// =====================================================
// THEME
// =====================================================

function applyTheme() {

    if (!themeBtn) {
        return;
    }


    const savedTheme =
        localStorage.getItem(
            "portfolio-theme"
        );


    if (
        savedTheme ===
        "light"
    ) {

        document.body.classList.add(
            "light-mode"
        );

        themeBtn.textContent =
            "🌙";

        themeBtn.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

    else {

        document.body.classList.remove(
            "light-mode"
        );

        themeBtn.textContent =
            "☀️";

        themeBtn.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    }

}


function toggleTheme() {

    const isLight =
        document.body.classList.contains(
            "light-mode"
        );


    if (isLight) {

        document.body.classList.remove(
            "light-mode"
        );

        localStorage.setItem(
            "portfolio-theme",
            "dark"
        );

        themeBtn.textContent =
            "☀️";

        themeBtn.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    }

    else {

        document.body.classList.add(
            "light-mode"
        );

        localStorage.setItem(
            "portfolio-theme",
            "light"
        );

        themeBtn.textContent =
            "🌙";

        themeBtn.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

}


if (themeBtn) {

    themeBtn.addEventListener(
        "click",
        toggleTheme
    );

}


// =====================================================
// SCROLL REVEAL ANIMATION
// =====================================================

const revealElements =
    document.querySelectorAll(
        ".section, .card, .project, .contact-card, .timeline-item"
    );


if (
    "IntersectionObserver"
    in window
) {

    const observer =
        new IntersectionObserver(
            function (
                entries,
                observer
            ) {

                entries.forEach(
                    function (
                        entry
                    ) {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "revealed"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.12
            }
        );


    revealElements.forEach(
        function (element) {

            element.classList.add(
                "reveal-element"
            );

            observer.observe(
                element
            );

        }
    );

}


// =====================================================
// INITIALIZE
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        applyTheme();

        updateTopButton();

    }
);
