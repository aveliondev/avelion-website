document.addEventListener("DOMContentLoaded", () => {
  const metricsContainer = document.getElementById("metrics-summary");
  const reloadBtn = document.getElementById("reloadData");
  const canvas = document.getElementById("productivityChart");
  const ctx = canvas.getContext("2d");

  function renderMetrics(summary) {
    metricsContainer.innerHTML = "";
    summary.forEach(metric => {
      const card = document.createElement("div");
      card.classList.add("metric-card");
      card.style.borderTopColor = metric.color;
      card.innerHTML = `
        <h3>${metric.name}</h3>
        <p class="metric-value" style="color:${metric.color};">
          ${metric.value}<span>${metric.unit}</span>
        </p>
      `;
      metricsContainer.appendChild(card);
    });
  }

  function renderChart(trend) {
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = 300;
    ctx.clearRect(0, 0, width, height);

    const maxVal = Math.max(...trend.map(t => t.value)) + 10;
    const stepX = width / (trend.length - 1);
    const scaleY = height / maxVal;

    ctx.beginPath();
    ctx.strokeStyle = "#3EB489";
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    trend.forEach((t, i) => {
      const x = i * stepX;
      const y = height - t.value * scaleY;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();

    // puntos
    trend.forEach((t, i) => {
      const x = i * stepX;
      const y = height - t.value * scaleY;
      ctx.beginPath();
      ctx.fillStyle = "#FFB400";
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    // etiquetas
    ctx.fillStyle = "#fff";
    ctx.font = "14px 'Inter', sans-serif";
    trend.forEach((t, i) => {
      const x = i * stepX;
      const y = height - t.value * scaleY;
      ctx.fillText(t.label, x - 10, height - 10);
    });
  }

  function loadData() {
    fetch("../data/productividad.json")
      .then(res => {
        if (!res.ok) throw new Error("Error al cargar productividad.json");
        return res.json();
      })
      .then(data => {
        renderMetrics(data.summary);
        renderChart(data.trend);
      })
      .catch(err => {
        console.error(err);
        metricsContainer.innerHTML = `<p style="color:red;">Error cargando datos. Revisa consola.</p>`;
      });
  }

  reloadBtn.addEventListener("click", loadData);

  loadData();
});
