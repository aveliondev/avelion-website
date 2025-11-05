/* ============================================================
   Avelion Developers - SERVICES.JS
   ------------------------------------------------------------
   Sección de servicios + modal de etapas con:
   - Timer automático (auto-slide)
   - Pausa / Reanudar con clic sobre el carrusel
   - Prev/Next siempre activos (navegan aún si está en pausa)
   - Barra de progreso sincronizada con el timer
============================================================= */

let currentStages = [];
let carouselIndex = 0;
let autoSlideTimer = null;
let isPaused = false;
const AUTO_SLIDE_MS = 5000; // ajustar duración por slide

function loadServices() {
  fetch('data/services.json')
    .then(res => res.json())
    .then(data => renderServices(data.avelion_offers))
    .catch(err => console.error('Error cargando servicios:', err));

  setupModal();
}

/* ---------- Render de tarjetas ---------- */
function renderServices(services) {
  const container = document.getElementById('services-grid');
  container.innerHTML = "";

  services.forEach(service => {
    const card = document.createElement("div");
    card.className = "service-card";
    card.innerHTML = `
      <img src="${service.icon_path}" alt="${service.sector} icon">
      <h3>${service.producto}</h3>
      <p>${service.descripcion}</p>
      <button class="btn-vermas" data-sector="${service.sector}">Ver más</button>
    `;
    container.appendChild(card);
  });

  // Delegación simple: attach listeners
  document.querySelectorAll(".btn-vermas").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const sectorName = e.currentTarget.dataset.sector;
      const service = services.find(s => s.sector === sectorName);
      if (service && service.etapas) openModal(service.etapas, 0);
    });
  });
}

/* ============================================================
   Modal setup: listeners (solo una vez)
============================================================= */
function setupModal() {
  const modal = document.getElementById("stage-modal");
  const closeBtn = modal.querySelector(".close");
  const prevBtn = modal.querySelector("#prev-stage");
  const nextBtn = modal.querySelector("#next-stage");
  const carousel = modal.querySelector("#carousel");

  closeBtn.onclick = closeModal;

  // Prev / Next: siempre deben navegar, incluso si está pausado
  prevBtn.onclick = (e) => {
    e.stopPropagation();
    manualNavigate(-1);
  };
  nextBtn.onclick = (e) => {
    e.stopPropagation();
    manualNavigate(1);
  };

  // Mostrar/ocultar botones al hover modal
  modal.addEventListener("mouseenter", () => {
    prevBtn.classList.add("visible");
    nextBtn.classList.add("visible");
  });
  modal.addEventListener("mouseleave", () => {
    prevBtn.classList.remove("visible");
    nextBtn.classList.remove("visible");
  });

  // Click sobre el carrusel: pausar / reanudar
  carousel.addEventListener("click", (e) => {
    // evita que clicks a botones interiores activen toggle
    if (e.target.closest("#prev-stage") || e.target.closest("#next-stage")) return;
    togglePause();
  });

  // Cierre si se hace click fuera del contenido
  window.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
}

/* ============================================================
   Abrir / cerrar modal
============================================================= */
function openModal(stages, startIndex = 0) {
  currentStages = stages || [];
  carouselIndex = Math.max(0, Math.min(startIndex, currentStages.length - 1));
  renderCarousel();

  const modal = document.getElementById("stage-modal");
  modal.style.display = "block";
  document.body.style.overflow = "hidden";

  isPaused = false; // por defecto al abrir, comenzamos despausado
  startAutoSlide();
}

function closeModal() {
  const modal = document.getElementById("stage-modal");
  modal.style.display = "none";
  document.body.style.overflow = "auto";
  stopAutoSlide();
  isPaused = false;
}

/* ============================================================
   Timer automático (auto-slide)
============================================================= */
function startAutoSlide() {
  stopAutoSlide(); // previene duplicados
  const indicator = document.getElementById("stage-indicator");

  // iniciar progresos visuales
  if (!isPaused) startProgressAnimation();

  autoSlideTimer = setInterval(() => {
    if (!isPaused) {
      navigateCarousel(1);
    }
  }, AUTO_SLIDE_MS);
}

function stopAutoSlide() {
  if (autoSlideTimer) {
    clearInterval(autoSlideTimer);
    autoSlideTimer = null;
  }
  stopProgressAnimation();
}

/* ============================================================
   Pausa / Reanudar
   - togglePause() mantiene el estado isPaused
   - la navegación manual sigue funcionando siempre
============================================================= */
function togglePause() {
  const indicator = document.getElementById("stage-indicator");

  isPaused = !isPaused;

  if (isPaused) {
    // Pausamos la animación visual
    indicator.classList.add("paused");
    indicator.classList.remove("progressing");
    indicator.textContent = `⏸ En pausa — Etapa ${carouselIndex + 1} de ${currentStages.length}`;
  } else {
    // Reanudar la animación y el texto
    indicator.classList.remove("paused");
    // reiniciar animación de progreso
    startProgressAnimation();
    indicator.textContent = `▶ Reanudado — Etapa ${carouselIndex + 1} de ${currentStages.length}`;
  }

  // Mostrar el estado momentáneamente y luego restaurar el contenido normal
  setTimeout(() => {
    renderCarousel();
  }, 900);
}

/* ============================================================
   Progreso visual (barra en #stage-indicator ::after)
   - startProgressAnimation: agrega clase 'progressing' que lanza la animación
   - stopProgressAnimation: remueve la clase
============================================================= */
function startProgressAnimation() {
  const indicator = document.getElementById("stage-indicator");
  // reiniciar animación: remove -> reflow -> add
  indicator.classList.remove("progressing");
  // force reflow
  void indicator.offsetWidth;
  indicator.classList.add("progressing");
  // aseguramos que no esté marcado como paused
  indicator.classList.remove("paused");
}

function stopProgressAnimation() {
  const indicator = document.getElementById("stage-indicator");
  indicator.classList.remove("progressing");
}

/* ============================================================
   Render y navegación
============================================================= */
function renderCarousel() {
  const carousel = document.getElementById("carousel");
  carousel.innerHTML = "";

  // Validación
  if (!currentStages || currentStages.length === 0) {
    carousel.innerHTML = "<p>No hay etapas definidas.</p>";
    return;
  }

  const etapa = currentStages[carouselIndex];

  const card = document.createElement("div");
  card.className = "carousel-card fade-in";
  card.innerHTML = `
    <div class="carousel-header">
      <img src="${etapa.icon_path}" alt="${etapa.nombre} icon" class="stage-icon">
      <div class="stage-header-content">
        <h4>${etapa.nombre}</h4>
        <span class="stage-time">${etapa.tiempo}</span>
      </div>
    </div>

    <p class="stage-description">${etapa.descripcion || ""}</p>

    <ul class="stage-deliverables">
      ${Array.isArray(etapa.entregables) ? etapa.entregables.map(item => `<li>${item}</li>`).join("") : ""}
    </ul>

    <div class="stage-footer">
      <p><strong>Precio:</strong> $${etapa.precio_usd} USD</p>
      <p><em>${etapa.valor_agregado}</em></p>
    </div>
  `;

  carousel.appendChild(card);

  // Actualizar indicador y reiniciar barra de progreso si no está en pausa
  const indicator = document.getElementById("stage-indicator");
  indicator.textContent = `Etapa ${carouselIndex + 1} de ${currentStages.length}`;

  // Reiniciar animación de progreso cuando cambiamos de card (solo si no está pausado)
  if (!isPaused) {
    startProgressAnimation();
  } else {
    // si está pausado, aseguramos que no haya animación visible
    stopProgressAnimation();
    indicator.classList.add("paused");
  }
}

/* Navegación normal (usada por timer) */
function navigateCarousel(direction) {
  if (!currentStages || currentStages.length === 0) return;
  carouselIndex = (carouselIndex + direction + currentStages.length) % currentStages.length;
  renderCarousel();
}

/* Navegación manual (prev/next) desde botones:
   - Si NO está pausado: reinicia timer y animación (para dar feedback)
   - Si está pausado: solo navega (no reanuda)
*/
function manualNavigate(direction) {
  navigateCarousel(direction);

  if (!isPaused) {
    // Reiniciar timer y progreso
    stopAutoSlide();
    startAutoSlide();
  } else {
    // Si está pausado, dejamos pausado pero actualizamos la UI
    const indicator = document.getElementById("stage-indicator");
    indicator.textContent = `⏸ En pausa — Etapa ${carouselIndex + 1} de ${currentStages.length}`;
  }
}

/* ============================================================
   Inicialización automática al cargar el script:
   - Asegúrate de llamar loadServices() desde tu main.js o al final de body.
============================================================= */
// Ejemplo: window.addEventListener('DOMContentLoaded', loadServices);
// pero no lo invoco automáticamente aquí para respetar tu flujo.
