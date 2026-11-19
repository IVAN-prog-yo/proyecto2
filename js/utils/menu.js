export default function menu() {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll(".nav-links a");

  if (!menuToggle || !nav) return;

  const setMenuState = (isOpen) => {
    menuToggle.classList.toggle("active", isOpen);
    nav.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  };

  menuToggle.addEventListener("click", () => {
    setMenuState(!nav.classList.contains("active"));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });
}
