import { badge, statCard } from "../components/cards.js";
import { pageHeader } from "../components/layout.js";
import { state } from "../state.js";
import { formatMethod } from "../utils/format.js";

export function alertsPage() {
  const alerts = state.data.alerts;
  const anomalies = state.data.anomalies;
  const tabs = [
    ["alerts", `Alerts (${alerts.length})`],
    ["anomalies", `Anomalies (${anomalies.length})`],
    ["history", "History"]
  ];

  return `
    ${pageHeader("Alerts & Anomalies", "Monitor and manage pipeline alerts and detected anomalies.")}
    <section class="grid stats">
      ${statCard("Critical", alerts.filter((a) => a.severity === "critical").length, "Immediate action required")}
      ${statCard("Warnings", alerts.filter((a) => a.severity === "warning").length, "Require attention")}
      ${statCard("Open", alerts.filter((a) => a.status === "open").length, "Unacknowledged")}
      ${statCard("Acknowledged", alerts.filter((a) => a.status === "acknowledged").length, "In progress")}
    </section>
    <section class="card" style="margin-top: 16px;">
      <div class="card-body">
        <div class="tabs">
          ${tabs.map(([id, label]) => `<button class="tab-button ${state.alertTab === id ? "active" : ""}" data-alert-tab="${id}">${label}</button>`).join("")}
        </div>
        <div class="list">${alertTabContent()}</div>
      </div>
    </section>
  `;
}

function alertTabContent() {
  if (state.alertTab === "anomalies") {
    return state.data.anomalies.map((anomaly) => `
      <div class="list-item">
        <div>
          <strong>${formatMethod(anomaly.method)} ${badge(anomaly.severity)}</strong>
          <small>Score ${anomaly.score} - ${new Date(anomaly.detectedAt).toLocaleString()}</small>
          <p>${anomaly.message}</p>
        </div>
      </div>
    `).join("");
  }

  if (state.alertTab === "history") {
    return state.data.alerts.map((alert) => `
      <div class="list-item">
        <div>
          <strong>${alert.title}</strong>
          <small>${alert.status} on ${new Date(alert.createdAt).toLocaleString()}</small>
        </div>
        ${badge(alert.status)}
      </div>
    `).join("");
  }

  return state.data.alerts.map((alert) => `
    <div class="list-item">
      <div>
        <strong>${alert.title}</strong>
        <small>${alert.description}</small>
      </div>
      <div>${badge(alert.severity)} ${badge(alert.status)}</div>
    </div>
  `).join("");
}
