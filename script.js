
/* =========================================
   NARENDRA REDDY - PORTFOLIO JAVASCRIPT
   ========================================= */


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("show");

        menuBtn.textContent = isOpen ? "✕" : "☰";
        menuBtn.setAttribute("aria-expanded", String(isOpen));

    });


    // Close menu after clicking a navigation link

    navMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("show");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

        });

    });

}


// LIGHT AND DARK THEME

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    // Restore previously selected theme

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {

        document.body.classList.add("light-mode");

        themeToggle.textContent = "☾";

    } else {

        themeToggle.textContent = "☀";

    }


    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const isLight = document.body.classList.contains("light-mode");

        themeToggle.textContent = isLight ? "☾" : "☀";

        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );

    });

}


// CURRENT YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


// BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });


    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// CLOSE MOBILE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", event => {

    if (!navMenu || !menuBtn) return;

    const clickedInsideMenu = navMenu.contains(event.target);

    const clickedMenuButton = menuBtn.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {

        navMenu.classList.remove("show");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    }

});
