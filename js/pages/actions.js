import { badge, statCard } from "../components/cards.js";
import { pageHeader } from "../components/layout.js";
import { pipelineName, state } from "../state.js";
import { capitalize, formatMethod } from "../utils/format.js";

const statuses = ["pending", "scheduled", "executing", "completed", "failed"];

export function actionsPage() {
  const actions = state.data.actions;

  return `
    ${pageHeader(
      "Auto-Healing Actions",
      "Manage corrective actions and remediation workflows.",
      `<button class="primary-button" data-open-dialog>New Action</button>`
    )}
    <section class="grid stats five">
      ${statuses.map((status) => statCard(capitalize(status), actions.filter((action) => action.status === status).length)).join("")}
    </section>
    <section class="card" style="margin-top: 16px;">
      <div class="card-body">
        <div class="tabs">
          ${statuses.map((status) => `<button class="tab-button ${state.actionTab === status ? "active" : ""}" data-action-tab="${status}">${capitalize(status)}</button>`).join("")}
        </div>
        <div class="list">
          ${actions.filter((action) => action.status === state.actionTab).map((action) => `
            <div class="list-item">
              <div>
                <strong>${formatMethod(action.type)}</strong>
                <small>${action.description}</small>
              </div>
              <div>
                ${badge(action.status)}
                ${action.status === "pending" ? `<button class="secondary-button" data-execute="${action.id}">Execute</button>` : ""}
              </div>
            </div>
          `).join("") || `<p>No ${state.actionTab} actions.</p>`}
        </div>
      </div>
    </section>
    <section class="card" style="margin-top: 16px;">
      <div class="card-header"><h2>Audit Log</h2><p>Complete history of remediation changes</p></div>
      <div class="card-body list">
        ${actions.map((action) => `
          <div class="list-item">
            <div>
              <strong>${formatMethod(action.type)} for ${pipelineName(action.pipelineId)}</strong>
              <small>${action.status} - ${new Date(action.createdAt).toLocaleString()}</small>
            </div>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}
