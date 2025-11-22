
// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  // Close nav when clicking a link (on mobile)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });
}

// Dynamic year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Simple contact form handler
function handleSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const status = document.getElementById("formStatus");

  if (!name.value || !email.value || !message.value) {
    status.textContent = "Please fill in all fields.";
    return false;
  }

  status.textContent = "Thank you, " + name.value + "! This demo form does not send emails, but you can contact me at muddamanilkumar143@gmail.com.";
  (event.target || event.srcElement).reset();
  return false;
}
