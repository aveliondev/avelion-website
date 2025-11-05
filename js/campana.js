document.addEventListener("DOMContentLoaded", () => {
  const ctrEl = document.getElementById("ctr-value");
  const cpcEl = document.getElementById("cpc-value");
  const roiEl = document.getElementById("roi-value");
  const reloadBtn = document.getElementById("reloadData");
  const canvas = document.getElementById("campaignChart");
  const ctx = canvas.getContext("2d");

  // Generar color aleatorio
  const randomColor = () => `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`;

  function renderChart(trendData) {
    const days = trendData.map(d => d.day);
    const clicks = trendData.map(d => d.clicks);
    const impressions = trendData.map(d => d.impressions);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const maxVal = Math.max(...impressions) * 1.1;
    const scale = canvas.height / maxVal;

    // Ejes
    ctx.strokeStyle = "#555";
    ctx.beginPath();
    ctx.moveTo(40, 10);
    ctx.lineTo(40, canvas.height - 30);
    ctx.lineTo(canvas.width - 10, canvas.height - 30);
    ctx.stroke();

    // Clicks (línea)
    ctx.strokeStyle = randomColor();
    ctx.beginPath();
    clicks.forEach((val, i) => {
      const x = 60 + i * 70;
      const y = canvas.height - 30 - val * scale;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Impresiones (barras)
    const barWidth = 30;
    ctx.fillStyle = randomColor();
    trendData.forEach((d, i) => {
      const x = 60 + i * 70 - barWidth / 2;
      const y = canvas.height - 30 - d.impressions * scale;
      const h = d.impressions * scale;
      ctx.fillRect(x, y, barWidth, h);
    });

    // Etiquetas
    ctx.fillStyle = "#ccc";
    ctx.font = "12px sans-serif";
    days.forEach((day, i) => {
      const x = 60 + i * 70;
      ctx.fillText(day, x - 10, canvas.height - 10);
    });
  }

  function loadCampaignData() {
    fetch("../data/campana.json")
      .then(res => {
        if (!res.ok) throw new Error("Error al cargar campana.json");
        return res.json();
      })
      .then(data => {
        const campaign = data.campaign;

        // Simular variación ligera
        const randomFactor = 0.9 + Math.random() * 0.2;
        ctrEl.textContent = (campaign.metrics.ctr * randomFactor).toFixed(2) + " %";
        cpcEl.textContent = "$" + (campaign.metrics.cpc * randomFactor).toFixed(2);
        roiEl.textContent = (campaign.metrics.roi * randomFactor).toFixed(1) + " %";

        renderChart(campaign.trend);
      })
      .catch(err => {
        console.error(err);
        document.getElementById("campana-dashboard").innerHTML =
          `<p style="color:red;text-align:center;">Error cargando datos. Revisa la consola.</p>`;
      });
  }

  reloadBtn.addEventListener("click", loadCampaignData);

  // Inicializar
  loadCampaignData();
});
