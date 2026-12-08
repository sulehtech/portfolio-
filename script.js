
// MOBILE MENU

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

if (menuToggle && navMenu) {

  // Open and close the menu
  menuToggle.addEventListener("click", function() {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close menu after clicking a navigation link
  const navLinks = navMenu.querySelectorAll("a");

  navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
      navMenu.classList.remove("active");

      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

}
