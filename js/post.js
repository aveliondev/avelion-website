/* ============================================================
   Avelion Developers - Post JS (Extendido)
   ------------------------------------------------------------
   Soporte para imágenes, citas, bloques de código y animaciones
============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const postId = parseInt(params.get("id"));
  const postTitle = document.getElementById("post-title");
  const postDate = document.getElementById("post-date");
  const postCategory = document.getElementById("post-category");
  const postContent = document.getElementById("post-content");
  const postHero = document.getElementById("post-hero");

  if (!postId) {
    postContent.innerHTML = "<p>Artículo no encontrado.</p>";
    return;
  }

  fetch("data/blog.json")
    .then(res => res.json())
    .then(posts => {
      const post = posts.find(p => p.id === postId);
      if (!post) {
        postContent.innerHTML = "<p>El artículo solicitado no existe.</p>";
        return;
      }

      postTitle.textContent = post.titulo;
      postDate.textContent = new Date(post.fecha).toLocaleDateString("es-MX", { year: 'numeric', month: 'long', day: 'numeric' });
      postCategory.textContent = post.categoria.toUpperCase();
      postContent.innerHTML = post.contenido;
      postHero.style.backgroundImage = `url('${post.imagen}')`;

      // Animaciones suaves al hacer scroll
      const animatedEls = document.querySelectorAll("#post-content p, #post-content img, blockquote, .code-block");
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      }, { threshold: 0.1 });

      animatedEls.forEach(el => observer.observe(el));
    })
    .catch(err => {
      console.error("Error cargando post:", err);
      postContent.innerHTML = "<p>Ocurrió un error al cargar el artículo.</p>";
    });
});
