// ============================================================
// NAVBAR BEIM SCROLLEN
// ============================================================

window.addEventListener("scroll", () => {

    const navbar = document.querySelector("nav");

    if (!navbar) {
        return;
    }

    if (window.scrollY > 50) {

        navbar.style.background = "#0f172a";

    } else {

        navbar.style.background = "#111827";

    }

});


// ============================================================
// HAMBURGER-MENÜ
// ============================================================

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

if (menuBtn && sidebar && overlay) {

    menuBtn.addEventListener("click", () => {

        menuBtn.classList.toggle("active");

        sidebar.classList.toggle("active");

        overlay.classList.toggle("active");

    });


    overlay.addEventListener("click", () => {

        menuBtn.classList.remove("active");

        sidebar.classList.remove("active");

        overlay.classList.remove("active");

    });

}


// ============================================================
// MENÜ SCHLIESSEN, WENN LINK ANGEKLICKT WIRD
// ============================================================

const menuLinks = document.querySelectorAll(".sidebar a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (menuBtn) {
            menuBtn.classList.remove("active");
        }

        if (sidebar) {
            sidebar.classList.remove("active");
        }

        if (overlay) {
            overlay.classList.remove("active");
        }

    });

});


// ============================================================
// AUFKLAPPBARE SKILL-KATEGORIEN
// ============================================================

const skillToggles =
    document.querySelectorAll(".skill-toggle");

skillToggles.forEach(toggle => {

    toggle.addEventListener("click", () => {

        const details =
            document.getElementById(
                toggle.getAttribute("aria-controls")
            );

        if (!details) {
            return;
        }

        const isExpanded =
            toggle.getAttribute("aria-expanded") === "true";

        toggle.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        details.hidden = isExpanded;

    });

});


// ============================================================

// Feedback wird lokal vorbereitet und im E-Mail-Programm des Besuchers geöffnet.
const feedbackForm = document.querySelector(".feedback-form");

if (feedbackForm) {
    feedbackForm.addEventListener("submit", event => {
        event.preventDefault();

        const formData = new FormData(feedbackForm);
        const name = formData.get("Name") || "";
        const email = formData.get("E-Mail") || "";
        const message = formData.get("Feedback") || "";
        const body = `Name: ${name}\nE-Mail: ${email}\n\nFeedback:\n${message}`;
        const subject = "Neues Feedback zur Portfolio-Website";

        window.location.href = `mailto:alexander.basner001@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
}
