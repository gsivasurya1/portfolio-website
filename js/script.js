// ===============================
// Portfolio Website JavaScript
// ===============================

// Current Year in Footer
const year = new Date().getFullYear();

const footerYear = document.getElementById("year");
if (footerYear) {
    footerYear.textContent = year;
}

// ===============================
// Typing Animation
// ===============================

const textArray = [
    "Full Stack Developer",
    "Web Designer",
    "JavaScript Developer",
    "Node.js Developer",
    "Problem Solver"
];

let textIndex = 0;
let charIndex = 0;

const typingElement = document.getElementById("typing");

function typeText() {

    if (!typingElement) return;

    if (charIndex < textArray[textIndex].length) {

        typingElement.textContent +=
            textArray[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeText, 100);

    } else {

        setTimeout(deleteText, 1500);

    }
}

function deleteText() {

    if (charIndex > 0) {

        typingElement.textContent =
            textArray[textIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(deleteText, 50);

    } else {

        textIndex++;

        if (textIndex >= textArray.length) {
            textIndex = 0;
        }

        setTimeout(typeText, 500);
    }
}

typeText();

// ===============================
// Scroll Animation
// ===============================

const observer = new IntersectionObserver(

(entries) => {

entries.forEach((entry) => {

if (entry.isIntersecting) {

entry.target.classList.add("show");

}

});

},

{
threshold: 0.2
}

);

document
.querySelectorAll(".project-card,.skill-card")
.forEach((el) => observer.observe(el));

// ===============================
// Navbar Shadow
// ===============================

window.addEventListener("scroll", () => {

const nav = document.querySelector("nav");

if (!nav) return;

if (window.scrollY > 50) {

nav.style.boxShadow =
"0 5px 20px rgba(0,0,0,.4)";

} else {

nav.style.boxShadow = "none";

}

});

// ===============================
// Contact Form Validation
// ===============================

const form = document.querySelector("form");

if (form) {

form.addEventListener("submit", (e) => {

const inputs = form.querySelectorAll("input, textarea");

let valid = true;

inputs.forEach((input) => {

if (input.value.trim() === "") {

valid = false;

input.style.border =
"2px solid red";

} else {

input.style.border =
"2px solid #22d3ee";

}

});

if (!valid) {

e.preventDefault();

alert("Please fill all fields.");

} else {

alert("Message Sent Successfully!");

}

});

}

// ===============================
// Back To Top Button
// ===============================

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

if (!topBtn) return;

if (window.scrollY > 300) {

topBtn.style.display = "block";

} else {

topBtn.style.display = "none";

}

});

if (topBtn) {

topBtn.addEventListener("click", () => {

window.scrollTo({
top: 0,
behavior: "smooth"
});

});

}

console.log("Portfolio Loaded Successfully");