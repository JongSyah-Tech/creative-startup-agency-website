document.addEventListener("DOMContentLoaded", () => {
  // auto year
  document.getElementById("year").textContent = new Date().getFullYear();

  // nav toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("hidden");
    navLinks.classList.toggle("flex");
    navLinks.classList.add("flex-col", "absolute", "top-16", "right-4", "bg-gray-800", "p-4", "rounded-lg", "space-y-4");
  });
});
