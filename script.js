// ===== 1. Mobile menu toggle =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu after a link is tapped (on phones)
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== 2. Contact form (front end only, no backend) =====
const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

function handleSubmit(event) {
  event.preventDefault(); // stop the page from reloading
  const name = document.getElementById("name").value.trim();
  statusText.textContent =
    `Thanks, ${name}! This demo form has no backend, so please email me directly.`;
  form.reset();
}

form.addEventListener("submit", handleSubmit);

// ===== 3. Current year in the footer =====
document.getElementById("year").textContent = new Date().getFullYear();
