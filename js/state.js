export const state = {
  route: "dashboard",
  data: null,
  selectedPipelineId: "orders",
  metricView: "latency",
  actionTab: "pending",
  alertTab: "alerts"
};

export async function loadData() {
  try {
    const response = await fetch("data.json");
    state.data = await response.json();
  } catch (error) {
    state.data = {
      pipelines: [],
      anomalies: [],
      alerts: [],
      actions: [],
      metrics: []
    };
    console.warn("Using empty sample data because data.json could not be loaded.", error);
  }
}

export function selectedPipeline() {
  return state.data.pipelines.find((pipeline) => pipeline.id === state.selectedPipelineId)
    || state.data.pipelines[0];
}

export function pipelineName(id) {
  return state.data.pipelines.find((pipeline) => pipeline.id === id)?.name || "Unknown pipeline";
}
