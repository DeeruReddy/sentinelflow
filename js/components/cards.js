import { state } from "../state.js";

export function statCard(label, value, detail = "") {
  return `
    <article class="card">
      <div class="card-body">
        <div class="metric-label">${label}</div>
        <div class="metric-value">${value}</div>
        ${detail ? `<p>${detail}</p>` : ""}
      </div>
    </article>
  `;
}

export function badge(value) {
  return `<span class="badge ${String(value).toLowerCase()}">${value}</span>`;
}

export function pipelineChips() {
  return `
    <div class="toolbar">
      ${state.data.pipelines.map((pipeline) => `
        <button class="chip ${pipeline.id === state.selectedPipelineId ? "active" : ""}" data-pipeline="${pipeline.id}">
          <span class="status-dot ${pipeline.status}"></span>${pipeline.name}
        </button>
      `).join("")}
    </div>
  `;
}
