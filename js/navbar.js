/* ============================
   Navbar JS - Avelion Developers
============================ */
async function loadNavbar() {
  try {
    const res = await fetch('data/navbar.json');
    const data = await res.json();
    const navbar = document.getElementById('navbar');

    // Separar items
    const startItem = data.items[0]; // Inicio
    const centerItems = data.items.slice(1, -1); // Nosotros, Portafolio, Blog
    const ctaItem = data.items[data.items.length - 1]; // Contacto

    // Generar HTML del navbar
    navbar.innerHTML = `
      <nav>
        <!-- Logo + Brand + Inicio -->
        <div class="logo-area">
          <a href="${startItem.link}" class="brand-link-horizontal">
            <div class="logo">
              <img src="${data.logo}" alt="Logo Avelion" id="navbar-logo">
            </div>
            <div class="brand-text">
              <span class="brand-name">${data.brand.name}</span>
              <span class="brand-tagline">${data.brand.tagline}</span>
            </div>
          </a>
        </div>

        <!-- Menú central -->
        <div class="nav-center">
          ${centerItems.map(item => `<a href="${item.link}">${item.label}</a>`).join('')}
        </div>

        <!-- CTA derecha -->
        <div class="nav-cta">
          
          <a href="${ctaItem.link}" class="cta"><span></span><span></span><span></span><span></span>${ctaItem.label}</a>
        </div>

        <!-- Toggle móvil -->
        <div class="menu-toggle">&#9776;</div>
      </nav>
    `;

    // 🔹 Asegurar que logo y brand-text estén en línea horizontal
    const logoArea = navbar.querySelector('.logo-area');
    logoArea.style.display = 'flex';
    logoArea.style.flexDirection = 'row';
    logoArea.style.alignItems = 'center';
    logoArea.style.gap = 'var(--space-sm)';

    // Toggle menú móvil
    const toggle = navbar.querySelector('.menu-toggle');
    const navCenter = navbar.querySelector('.nav-center');
    toggle.addEventListener('click', () => navCenter.classList.toggle('active'));

    // Cambiar color navbar al hacer scroll
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

  } catch (err) {
    console.error('Error cargando el navbar:', err);
  }
}

// Ejecutar al cargar DOM
document.addEventListener('DOMContentLoaded', loadNavbar);
