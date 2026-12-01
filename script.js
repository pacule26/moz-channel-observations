function drawBarChart(canvasId, labels, values, options) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const maxValue = options.max || Math.max(...values) * 1.22;
  const left = 72;
  const right = 28;
  const top = 35;
  const bottom = 74;
  const chartHeight = height - top - bottom;
  const chartWidth = width - left - right;

  ctx.clearRect(0, 0, width, height);
  ctx.font = "20px DM Sans, Arial";
  ctx.textBaseline = "middle";

  for (let i = 0; i <= 4; i++) {
    const y = top + (chartHeight / 4) * i;
    const value = maxValue - (maxValue / 4) * i;
    ctx.strokeStyle = options.grid || "rgba(128,150,150,.18)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(width - right, y);
    ctx.stroke();
    ctx.fillStyle = options.axis || "#8a9a9d";
    ctx.textAlign = "right";
    ctx.fillText(value.toFixed(options.decimals || 0), left - 18, y);
  }

  const slot = chartWidth / labels.length;
  const barWidth = Math.min(slot * 0.48, 74);

  labels.forEach((label, i) => {
    const x = left + slot * i + (slot - barWidth) / 2;
    const barHeight = (values[i] / maxValue) * chartHeight;
    const y = top + chartHeight - barHeight;

    ctx.fillStyle = options.fill || "#64c8b7";
    ctx.fillRect(x, y, barWidth, barHeight);

    ctx.fillStyle = options.value || "#087c78";
    ctx.textAlign = "center";
    ctx.font = "700 23px Manrope, Arial";
    ctx.fillText(values[i].toFixed(options.decimals || 0) + (options.unit || ""), x + barWidth / 2, y - 22);

    ctx.fillStyle = options.label || "#61777b";
    ctx.font = "18px DM Sans, Arial";
    ctx.fillText(label, x + barWidth / 2, height - 34);
  });
}

function redrawCharts() {
  drawBarChart("grafSST",
    ["Ponta do Ouro", "Maputo", "Ilha de Moç."],
    [24.4, 24.9, 27.3],
    { max: 30, decimals: 1, unit: "°", fill: "#64c8b7", value: "#087c78", axis: "#71878a", grid: "rgba(128,150,150,.18)" }
  );
  drawBarChart("grafChl",
    ["Sofala", "Anel antic.", "Turb. cicl.", "Madagáscar"],
    [3.2, 0.8, 2.8, 0.5],
    { max: 4, decimals: 1, unit: "", fill: "#d9b85b", value: "#f0cf78", axis: "#91a9a9", label: "#a3b4b4", grid: "rgba(190,210,210,.10)" }
  );
}

redrawCharts();
window.addEventListener("resize", redrawCharts);

const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});
