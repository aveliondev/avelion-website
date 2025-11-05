/* ============================================================
   Avelion Developers - Blog JS
   ------------------------------------------------------------
   - Carga dinámica desde blog.json
   - Filtros por categoría
   - Efectos de entrada animados
============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const blogGrid = document.getElementById("blog-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");

  // Cargar posts desde JSON
  fetch("data/blog.json")
    .then(res => res.json())
    .then(posts => {
      renderPosts(posts);

      // Filtros por categoría
      filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
          filterBtns.forEach(b => b.classList.remove("active"));
          btn.classList.add("active");

          const category = btn.dataset.category;
          const filtered = category === "all" ? posts : posts.filter(p => p.categoria === category);
          renderPosts(filtered);
        });
      });
    })
    .catch(err => console.error("Error cargando blog:", err));

  // Renderizado dinámico
  function renderPosts(posts) {
    blogGrid.innerHTML = "";

    posts.forEach((post, index) => {
      const card = document.createElement("article");
      card.classList.add("blog-card", "fade-in");
      card.style.animationDelay = `${index * 0.1}s`;

      card.innerHTML = `
        <div class="blog-card-image">
          <img src="${post.imagen}" alt="${post.titulo}">
        </div>
        <div class="blog-card-content">
          <span class="blog-date">${new Date(post.fecha).toLocaleDateString("es-MX", { year: 'numeric', month: 'short', day: 'numeric' })}</span>
          <h3>${post.titulo}</h3>
          <p>${post.extracto}</p>
          <a href="post.html?id=${post.id}" class="read-more">Leer más →</a>

        </div>
      `;

      blogGrid.appendChild(card);
    });
  }
});
