
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    console.log("menu clicked");

  });
}


const collapsibleHeaders = document.querySelectorAll(".collapsible-header");

collapsibleHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    const body = header.nextElementSibling;
    const chevron = header.querySelector(".chevron");

    if (!body) return;

    const isOpen = body.classList.contains("open");
    body.classList.toggle("open", !isOpen);

    if (chevron) {
      chevron.textContent = isOpen ? "+" : "−";
    }
  });
});
