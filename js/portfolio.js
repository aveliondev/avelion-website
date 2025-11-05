document.addEventListener("DOMContentLoaded", () => {
  const portfolioGrid = document.getElementById("portfolio-grid");

  // ✅ Ruta correcta según tu estructura
  fetch("data/portfolio.json")
    .then(response => {
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
      return response.json();
    })
    .then(demos => {
      portfolioGrid.innerHTML = ""; // limpiar contenedor

      demos.forEach(demo => {
        const card = document.createElement("div");
        card.className = "portfolio-card fade-in";

        card.innerHTML = `
          <img src="${demo.imagen}" alt="${demo.titulo}">
          <div class="card-content">
            <h3>${demo.titulo}</h3>
            <p>${demo.descripcion}</p>
            <a href="${demo.link}" target="_blank" class="btn btn-outline">Ver demo</a>
          </div>
        `;

        portfolioGrid.appendChild(card);
      });
    })
    .catch(error => {
      console.error("Error cargando demos:", error);
      portfolioGrid.innerHTML = `<p style="text-align:center;color:#ff7777;">Error cargando demos. Revisa console para más detalles.</p>`;
    });
});
