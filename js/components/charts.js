export function chartSvg(type, metrics) {
  const metricMap = {
    latency: ["latency", "Latency (ms)", "chart-line"],
    throughput: ["throughput", "Throughput", "chart-area"],
    errors: ["errorRate", "Error Rate (%)", "bar"],
    records: ["records", "Records", "chart-area"]
  };
  const [key, title, className] = metricMap[type] || metricMap.latency;
  const values = metrics.map((point) => point[key]);
  const max = Math.max(...values) || 1;
  const width = 760;
  const height = 300;
  const pad = 36;
  const points = metrics.map((point, index) => {
    const x = pad + index * ((width - pad * 2) / (metrics.length - 1));
    const y = height - pad - (point[key] / max) * (height - pad * 2);
    return { x, y, label: point.time };
  });

  if (type === "errors") {
    return barChart(title, points, width, height, pad);
  }

  const path = points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" ");
  const areaPath = `${path} L ${points[points.length - 1].x} ${height - pad} L ${points[0].x} ${height - pad} Z`;

  return `
    <h3>${title}</h3>
    <svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${title} chart">
      ${gridLines(width, height, pad)}
      ${className === "chart-area" ? `<path class="chart-area" d="${areaPath}"></path>` : ""}
      <path class="${className}" d="${path}"></path>
      ${points.map((point) => `<circle cx="${point.x}" cy="${point.y}" r="4" fill="#176b87"></circle>`).join("")}
      ${axisLabels(points, height, pad)}
    </svg>
  `;
}

export function slaRow(label, value) {
  return `
    <div class="sla-row">
      <div><strong>${label}</strong><strong>${value}%</strong></div>
      <div class="progress" style="width: 100%;"><span style="width: ${value}%"></span></div>
    </div>
  `;
}

function barChart(title, points, width, height, pad) {
  const barWidth = 48;
  return `
    <h3>${title}</h3>
    <svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${title} chart">
      ${gridLines(width, height, pad)}
      ${points.map((point) => {
        const barHeight = height - pad - point.y;
        return `<rect class="bar" x="${point.x - barWidth / 2}" y="${point.y}" width="${barWidth}" height="${barHeight}" rx="4"></rect>`;
      }).join("")}
      ${axisLabels(points, height, pad)}
    </svg>
  `;
}

function gridLines(width, height, pad) {
  return [0, 1, 2, 3, 4].map((item) => {
    const y = pad + item * ((height - pad * 2) / 4);
    return `<line class="chart-grid" x1="${pad}" x2="${width - pad}" y1="${y}" y2="${y}"></line>`;
  }).join("");
}

function axisLabels(points, height, pad) {
  return points.map((point) => `
    <text x="${point.x}" y="${height - 10}" text-anchor="middle" font-size="12" fill="#607086">${point.label}</text>
  `).join("") + `<line x1="${pad}" x2="${points[points.length - 1].x}" y1="${height - pad}" y2="${height - pad}" stroke="#607086"></line>`;
}
