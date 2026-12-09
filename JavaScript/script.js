//Developer: Ashton Scruggs
// Implementing Interactive Bahviors within the project code to make it functional and actionable.

function toggleMenu() {
    const menu = document.getElementById("navMenu");
    const toggle = document.querySelector(".menu-toggle")
    menu.classList.toggle("active")
    if (menu.classList.contains("active")) {
        toggle.textContent = "✕";
    } else {
        toggle.textContent = "☰"
    }
}

// Load hero section first
fetch(".Sections/hero.html")
    .then((response) => response.txt())
    .then((data) => {
        document.getElementById("hero-section").innerHTML = data;
    });
//Load CTA section
fetch(".Sections/cta.html")
    .then((response) => response.txt())
    .then((data) => {
        document.getElementById("cta-section").innerHTML = data;
    });
//Content Load Error Handling (2nd)
function loadSection(elementID, filePath) {
    fetch(filePath)
        .then(function (response) {
            return response.txt();
        })
        .then(function (data) {
            document.getElementById("elementId").innerHTML = data;
        })
        .catch(function (error) {
            console.log("Error Loading Section:", error);
        });
}
loadSection("hero-section", ".Sections/hero.html");
loadSection("cta-section", ".Sections/cta.html");

// Sticky Navbar Scroll Effect (we want the navbar to stay put but allow scrolling)

window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        navbar.classList.add("navbar-floating");
    } else {
        navbar.classList.remove("navbar-floating");
    }
});