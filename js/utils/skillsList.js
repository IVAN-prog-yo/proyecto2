import skills from "../data/skills.js";

export default function skillsList() {
  const skillsContainer = document.querySelector("#skills-list");
  if (!skillsContainer) return;

  const masteredSkills = skills
    .filter((skill) => skill.state === "dominada")
    .map((skill) => `
      <article class="skill-card">
        <img src="${skill.icon}" alt="" width="48" height="48">
        <h3>${skill.name}</h3>
        <p class="skill-level">${skill.level}</p>
        <p>${skill.description}</p>
        <ul class="skill-tags" aria-label="Tecnologías relacionadas">
          ${skill.tags.map((tag) => `<li>${tag}</li>`).join("")}
        </ul>
      </article>
    `)
    .join("");

  skillsContainer.innerHTML = masteredSkills;
}
