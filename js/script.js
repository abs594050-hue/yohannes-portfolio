// Esrom Yohannes portfolio: interactivity
// Runs after the page has loaded so every element exists.
document.addEventListener("DOMContentLoaded", function () {

  // ---------- FEATURE 1: Contact form validation (mandatory) ----------
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  // Simple email pattern: text@text.text with no spaces
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    feedback.className = "mt-3 mb-0"; // reset previous message colour

    // Check that no field is empty
    if (name === "" || email === "" || message === "") {
      showFeedback("Please fill in your name, email address and message.", "error");
      return;
    }
    // Check that the email format is valid
    if (!emailPattern.test(email)) {
      showFeedback("Please enter a valid email address, for example name@example.com.", "error");
      return;
    }
    // All checks passed
    showFeedback("Thank you, " + name + ". Your message was sent successfully.", "success");
    form.reset();
  });

  // Shows a red (error) or green (success) message in the feedback paragraph
  function showFeedback(text, type) {
    feedback.textContent = text;
    feedback.classList.add(type);
  }

  // ---------- FEATURE 2a: Dark / Light mode toggle ----------
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    themeToggle.textContent = isLight ? "Dark mode" : "Light mode";
  });

  // ---------- FEATURE 2b: Time-based greeting in the Hero section ----------
  const greeting = document.getElementById("greeting");
  const hour = new Date().getHours();
  let text = "Good evening";
  if (hour < 12) { text = "Good morning"; }
  else if (hour < 18) { text = "Good afternoon"; }
  greeting.textContent = text + ", welcome to my portfolio";

  // ---------- FEATURE 2c: Project category filter ----------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const filter = button.dataset.filter;

      // Highlight the active button
      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      button.classList.add("active");

      // Show matching cards, hide the rest
      projectItems.forEach(function (item) {
        const show = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("d-none", !show);
      });
    });
  });

  // ---------- Footer: current year ----------
  document.getElementById("year").textContent = new Date().getFullYear();
});
