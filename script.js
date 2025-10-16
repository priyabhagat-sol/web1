function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function callForHelp() {
  alert("🍽️ Need help? Contact TastyBites now!");
  scrollToSection("contact");
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("✅ Message sent successfully! We’ll get back to you soon.");
});
