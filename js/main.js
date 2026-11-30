import { header, footer } from "./templates/template.js";
import darkMode from "./utils/darkMode.js";
import menu from "./utils/menu.js";
import skillsList from "./utils/skillsList.js";
import cheatsheetsList from "./utils/cheatsheetsList.js";
import resourcesGenerator from "./utils/resourcesGenerator.js";

const headerContainer = document.querySelector("#header");
const footerContainer = document.querySelector("#footer");

if (headerContainer) headerContainer.innerHTML = header;
if (footerContainer) footerContainer.innerHTML = footer;

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-links a").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});

darkMode();
menu();
skillsList();
cheatsheetsList();
resourcesGenerator();
