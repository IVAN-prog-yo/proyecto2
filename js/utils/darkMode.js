export default function darkMode() {
  const themeToggle = document.querySelector(".theme-toggle");
  if (!themeToggle) return;

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("theme");
  } catch (error) {
    savedTheme = null;
  }

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark-mode", isDark);
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Activar modo claro" : "Activar modo oscuro"
    );
  };

  applyTheme(savedTheme === "dark" ? "dark" : "light");

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark-mode");
    const theme = isDark ? "dark" : "light";

    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      // The theme still applies if browser storage is unavailable.
    }

    applyTheme(theme);
  });
}
