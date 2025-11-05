document.addEventListener("DOMContentLoaded", () => {
  // Cargar contenido desde landing.json
  fetch("../data/landing.json")
    .then(response => {
      if (!response.ok) throw new Error("Error al cargar landing.json");
      return response.json();
    })
    .then(data => {
      // Hero
      document.getElementById("landing-title").textContent = data.hero.title;
      document.getElementById("landing-subtitle").textContent = data.hero.subtitle;
      document.getElementById("landing-cta").textContent = data.hero.cta_text;

      // Features
      const featuresGrid = document.getElementById("features-grid");
      featuresGrid.innerHTML = data.features.map(f => `
        <div class="feature-card">
          <div class="icon">${f.icon}</div>
          <h3>${f.title}</h3>
          <p>${f.description}</p>
        </div>
      `).join("");

      // Testimonials
      const testimonialsContainer = document.getElementById("testimonials-container");
      testimonialsContainer.innerHTML = data.testimonials.map(t => `
        <div class="testimonial-card">
          <p>"${t.comment}"</p>
          <h4>${t.name}</h4>
          <span>${t.role}</span>
        </div>
      `).join("");
    })
    .catch(error => {
      console.error(error);
      document.body.innerHTML = `<p style="text-align:center;color:red;">Error cargando demo. Ver consola.</p>`;
    });
});
