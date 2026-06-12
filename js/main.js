import { setActiveNavigation } from "./components/layout.js";
import { actionsPage } from "./pages/actions.js";
import { alertsPage } from "./pages/alerts.js";
import { dashboardPage } from "./pages/dashboard.js";
import { metricsPage } from "./pages/metrics.js";
import { pipelinesPage, renderPipelineRows } from "./pages/pipelines.js";
import { loadData, state } from "./state.js";
import { formatMethod } from "./utils/format.js";

const routes = {
  dashboard: dashboardPage,
  pipelines: pipelinesPage,
  metrics: metricsPage,
  alerts: alertsPage,
  actions: actionsPage
};

const view = document.querySelector("#view");
const dialog = document.querySelector("#actionDialog");

function setRouteFromHash() {
  const route = location.hash.replace("#", "") || "dashboard";
  state.route = routes[route] ? route : "dashboard";
  render();
}

function render() {
  setActiveNavigation();
  view.innerHTML = routes[state.route]();

  if (state.route === "pipelines") {
    renderPipelineRows();
  }

  attachEvents();
}

function attachEvents() {
  document.querySelectorAll("[data-pipeline]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedPipelineId = button.dataset.pipeline;
      render();
    });
  });

  document.querySelectorAll("[data-metric-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.metricView = button.dataset.metricTab;
      render();
    });
  });

  document.querySelectorAll("[data-alert-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.alertTab = button.dataset.alertTab;
      render();
    });
  });

  document.querySelectorAll("[data-action-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.actionTab = button.dataset.actionTab;
      render();
    });
  });

  document.querySelectorAll("[data-open-dialog]").forEach((button) => {
    button.addEventListener("click", openActionDialog);
  });

  document.querySelectorAll("[data-execute]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = state.data.actions.find((item) => item.id === button.dataset.execute);
      if (action) action.status = "completed";
      render();
    });
  });

  const search = document.querySelector("#pipelineSearch");
  if (search) {
    search.addEventListener("input", () => renderPipelineRows(search.value));
  }

  const refresh = document.querySelector("[data-refresh]");
  if (refresh) {
    refresh.addEventListener("click", () => {
      refresh.textContent = "Updated";
      setTimeout(() => {
        refresh.textContent = "Refresh";
      }, 900);
    });
  }
}

function openActionDialog() {
  const select = document.querySelector("#dialogPipeline");
  select.innerHTML = state.data.pipelines.map((pipeline) => `
    <option value="${pipeline.id}" ${pipeline.id === state.selectedPipelineId ? "selected" : ""}>${pipeline.name}</option>
  `).join("");
  dialog.showModal();
}

document.querySelector("#createActionButton").addEventListener("click", () => {
  const pipelineId = document.querySelector("#dialogPipeline").value;
  const type = document.querySelector("#dialogAction").value;

  state.data.actions.unshift({
    id: `r${Date.now()}`,
    pipelineId,
    type,
    status: "pending",
    createdAt: new Date().toISOString(),
    description: `${formatMethod(type)} action created manually.`
  });

  state.route = "actions";
  state.actionTab = "pending";
  location.hash = "actions";
  render();
});

window.addEventListener("hashchange", setRouteFromHash);

loadData().then(setRouteFromHash);
