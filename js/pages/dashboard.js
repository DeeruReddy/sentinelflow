import { badge, pipelineChips, statCard } from "../components/cards.js";
import { pageHeader } from "../components/layout.js";
import { selectedPipeline, state } from "../state.js";
import { formatMethod } from "../utils/format.js";

export function dashboardPage() {
  const pipeline = selectedPipeline();
  const alerts = state.data.alerts.filter((alert) => alert.status === "open");
  const anomalies = state.data.anomalies;
  const criticalCount = anomalies.filter((item) => item.severity === "critical").length;

  return `
    ${pageHeader(
      "ETL Monitoring",
      "Real-time pipeline health, anomaly detection, and remediation control.",
      `<button class="primary-button" data-refresh>Refresh</button>`
    )}
    ${pipelineChips()}
    <section class="grid stats">
      ${statCard("Pipeline Status", badge(pipeline.status), "Current selected pipeline")}
      ${statCard("Critical Issues", criticalCount, "Anomalies detected")}
      ${statCard("Latency", `${pipeline.latency}ms`, "End-to-end processing")}
      ${statCard("Throughput", pipeline.throughput, "Records per second")}
    </section>

    <section class="grid two-columns" style="margin-top: 16px;">
      <article class="card">
        <div class="card-header">
          <h2>Recent Anomalies</h2>
          <p>Detected anomalies in the last 24 hours</p>
        </div>
        <div class="card-body list">
          ${anomalies.map((anomaly) => `
            <div class="list-item">
              <div>
                <strong>${formatMethod(anomaly.method)}</strong>
                <small>${anomaly.message}</small>
              </div>
              ${badge(anomaly.severity)}
            </div>
          `).join("")}
        </div>
      </article>

      <article class="card">
        <div class="card-header">
          <h2>Open Alerts</h2>
          <p>${alerts.length} active</p>
        </div>
        <div class="card-body list">
          ${alerts.map((alert) => `
            <div class="list-item">
              <div>
                <strong>${alert.title}</strong>
                <small>${alert.description}</small>
              </div>
              ${badge(alert.severity)}
            </div>
          `).join("") || `<p>No active alerts.</p>`}
        </div>
      </article>
    </section>

    <section class="card" style="margin-top: 16px;">
      <div class="card-header"><h2>Quick Actions</h2></div>
      <div class="card-body toolbar">
        <a class="secondary-button" href="#pipelines">View Pipeline Catalog</a>
        <a class="secondary-button" href="#metrics">Analyze Metrics</a>
        <a class="secondary-button" href="#actions">View Audit Log</a>
        <button class="secondary-button" data-open-dialog>Configure Remediation</button>
      </div>
    </section>
  `;
}
