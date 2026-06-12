import { chartSvg, slaRow } from "../components/charts.js";
import { pipelineChips, statCard } from "../components/cards.js";
import { pageHeader } from "../components/layout.js";
import { selectedPipeline, state } from "../state.js";

export function metricsPage() {
  const pipeline = selectedPipeline();
  const tabs = [
    ["latency", "Latency"],
    ["throughput", "Throughput"],
    ["errors", "Error Rate"],
    ["records", "Records"]
  ];

  return `
    ${pageHeader("Metrics Explorer", "Analyze ETL pipeline performance metrics and KPIs.")}
    ${pipelineChips()}
    <section class="grid stats">
      ${statCard("Avg Latency", `${pipeline.latency}ms`, "End-to-end")}
      ${statCard("Throughput", pipeline.throughput, "Records/sec")}
      ${statCard("Error Rate", `${pipeline.errorRate}%`, "Failed records")}
      ${statCard("SLA Status", "99.5%", "Compliance")}
    </section>
    <section class="card" style="margin-top: 16px;">
      <div class="card-header">
        <h2>Time Series</h2>
        <p>Recent performance sample data</p>
      </div>
      <div class="card-body">
        <div class="tabs">
          ${tabs.map(([id, label]) => `<button class="tab-button ${state.metricView === id ? "active" : ""}" data-metric-tab="${id}">${label}</button>`).join("")}
        </div>
        ${chartSvg(state.metricView, state.data.metrics)}
      </div>
    </section>
    <section class="card" style="margin-top: 16px;">
      <div class="card-header"><h2>SLA Compliance</h2><p>Pipeline performance against SLA targets</p></div>
      <div class="card-body">
        ${slaRow("Latency SLA (< 5s)", 99.5)}
        ${slaRow("Error Rate SLA (< 1%)", 98.2)}
        ${slaRow("Availability SLA (> 99%)", 99.8)}
      </div>
    </section>
  `;
}
