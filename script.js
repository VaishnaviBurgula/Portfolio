const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  // Get form data
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Show success message
  status.textContent =
    "Thank you, " + name + "! Your message has been submitted successfully.";
  status.style.color = "green";

  // Clear form
  form.reset();
});
