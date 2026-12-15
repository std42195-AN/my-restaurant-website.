
// Angeethi - JavaScript

// ---------- Feature 1: Menu category filter (DOM manipulation + events) ----------
const filterButtons = document.querySelectorAll(".filter-btn");
const dishes = document.querySelectorAll(".dish");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selected = button.dataset.filter;

    // Highlight the clicked button
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");

    // Show or hide each dish
    dishes.forEach(function (dish) {
      const matches = selected === "all" || dish.dataset.cat === selected;
      dish.classList.toggle("hidden", !matches);
    });
  });
});

// ---------- Feature 2: Contact form validation ----------
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const statusText = document.getElementById("formStatus");

function showError(input, errorId, text) {
  document.getElementById(errorId).textContent = text;
  input.classList.toggle("invalid", text !== "");
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  let valid = true;

  if (nameInput.value.trim().length < 3) {
    showError(nameInput, "nameError", "Please enter your full name (at least 3 letters).");
    valid = false;
  } else {
    showError(nameInput, "nameError", "");
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, "emailError", "Enter a valid email, like name@example.com.");
    valid = false;
  } else {
    showError(emailInput, "emailError", "");
  }

  if (messageInput.value.trim().length < 10) {
    showError(messageInput, "messageError", "Please add the date, time and guests (at least 10 characters).");
    valid = false;
  } else {
    showError(messageInput, "messageError", "");
  }

  if (valid) {
    statusText.textContent = "Thank you, " + nameInput.value.trim() + "! We will confirm your table by phone soon.";
    form.reset();
  } else {
    statusText.textContent = "";
  }
});