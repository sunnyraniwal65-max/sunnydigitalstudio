
document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Contact form basic validation
  const orderForm = document.querySelector("#orderForm");

  if (orderForm) {
    orderForm.addEventListener("submit", event => {
      event.preventDefault();

      const name = orderForm.querySelector('[name="name"]');
      const email = orderForm.querySelector('[name="email"]');

      if (!name || !name.value.trim()) {
        alert("Please enter your name.");
        return;
      }

      if (!email || !email.value.trim()) {
        alert("Please enter your email.");
        return;
      }

      alert("Thank you! Your form is ready. Order submission will be connected soon.");
    });
  }

  // Current year in footer
  const year = document.querySelector("#currentYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const menuButton = document.querySelector("#menuButton");
  const navLinks = document.querySelector("#navLinks");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
});
