import resources from "../data/resources.js";

export default function resourcesGenerator() {
  const tabsContainer = document.querySelector("#resource-tabs");
  const panelsContainer = document.querySelector("#resource-panels");
  if (!tabsContainer || !panelsContainer) return;

  tabsContainer.innerHTML = resources.map((group, index) => `
    <button
      class="resource-tab"
      id="resource-tab-${index}"
      type="button"
      role="tab"
      aria-controls="resource-panel-${index}"
      aria-selected="${index === 0}"
      tabindex="${index === 0 ? "0" : "-1"}"
    >${group.category}</button>
  `).join("");

  panelsContainer.innerHTML = resources.map((group, index) => `
    <section
      class="resource-panel"
      id="resource-panel-${index}"
      role="tabpanel"
      aria-labelledby="resource-tab-${index}"
      ${index === 0 ? "" : "hidden"}
    >
      <ul class="resource-list">
        ${group.items.map((item) => `
          <li class="resource-card">
            <h2><a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.title}</a></h2>
            <p>${item.note}</p>
          </li>
        `).join("")}
      </ul>
    </section>
  `).join("");

  const tabs = Array.from(tabsContainer.querySelectorAll('[role="tab"]'));
  const activateTab = (activeIndex) => {
    tabs.forEach((tab, index) => {
      const active = index === activeIndex;
      tab.setAttribute("aria-selected", String(active));
      tab.setAttribute("tabindex", active ? "0" : "-1");
      panelsContainer.querySelector(`#resource-panel-${index}`).hidden = !active;
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(index));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;
      else return;

      event.preventDefault();
      activateTab(nextIndex);
      tabs[nextIndex].focus();
    });
  });
}
