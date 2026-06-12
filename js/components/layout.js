import { state } from "../state.js";

export function pageHeader(title, subtitle, action = "") {
  return `
    <header class="page-header">
      <div>
        <h1>${title}</h1>
        <p>${subtitle}</p>
      </div>
      ${action}
    </header>
  `;
}

export function setActiveNavigation() {
  document.querySelectorAll(".nav-list a").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === state.route);
  });
}
