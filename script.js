// ===== Hamburger Menu Toggle =====
const hamburger = document.getElementById("Hamburger");
const navList = document.querySelector(".nav-list");

hamburger.addEventListener("click", () => {
  navList.classList.toggle("open");
  hamburger.classList.toggle("open");
});
