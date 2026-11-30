import cheatsheets from "../data/cheatsheets.js";

export default function cheatsheetsList() {
  const container = document.querySelector("#cheatsheets-list");
  if (!container) return;

  container.innerHTML = cheatsheets.map((cheatsheet) => `
    <a class="cheatsheet-card" href="${cheatsheet.link}">
      <img src="${cheatsheet.icon}" alt="" width="52" height="52">
      <h2>${cheatsheet.name}</h2>
      <span>Consultar cheatsheet</span>
    </a>
  `).join("");
}
