import { badge, statCard } from "../components/cards.js";
import { pageHeader } from "../components/layout.js";
import { state } from "../state.js";
import { relativeTime } from "../utils/format.js";

export function pipelinesPage() {
  return `
    ${pageHeader(
      "Pipeline Catalog",
      "All registered ETL pipelines and their operational status.",
      `<button class="primary-button" data-open-dialog>New Pipeline</button>`
    )}
    <input class="search-box" id="pipelineSearch" type="search" placeholder="Search pipelines..." />
    <section class="card" style="margin-top: 16px;">
      <div class="card-header">
        <h2>Registered Pipelines</h2>
        <p>${state.data.pipelines.length} pipelines</p>
      </div>
      <div class="card-body table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Last Run</th>
              <th>Success Rate</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody id="pipelineRows"></tbody>
        </table>
      </div>
    </section>
    <section class="grid stats" style="margin-top: 16px;">
      ${statCard("Total Pipelines", state.data.pipelines.length)}
      ${statCard("Active", state.data.pipelines.filter((p) => p.status === "active").length)}
      ${statCard("Paused", state.data.pipelines.filter((p) => p.status === "paused").length)}
      ${statCard("Failed", state.data.pipelines.filter((p) => p.status === "failed").length)}
    </section>
  `;
}

export function renderPipelineRows(query = "") {
  const rows = document.querySelector("#pipelineRows");
  if (!rows) return;

  const filtered = state.data.pipelines.filter((pipeline) => {
    const text = `${pipeline.name} ${pipeline.description}`.toLowerCase();
    return text.includes(query.toLowerCase());
  });

  rows.innerHTML = filtered.map((pipeline) => `
    <tr>
      <td>
        <strong>${pipeline.name}</strong>
        <small>${pipeline.description}</small>
      </td>
      <td>${badge(pipeline.status)}</td>
      <td>${relativeTime(pipeline.lastRun)}</td>
      <td>
        <div class="progress"><span style="width: ${pipeline.successRate}%"></span></div>
        <small>${pipeline.successRate}%</small>
      </td>
      <td>${new Date(pipeline.createdAt).toLocaleDateString()}</td>
    </tr>
  `).join("");
}
