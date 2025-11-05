async function loadHero() {
  try {
    const response = await fetch("data/hero.json"); // ruta a tu JSON
    if (!response.ok) throw new Error("No se pudo cargar hero.json");
    const heroData = await response.json();

    const heroSection = document.getElementById('hero');
    heroSection.innerHTML = `
      <div class="hero-bg">
        <img src="${heroData.backgroundImage}" alt="Fondo tecnológico" class="parallax-bg">
      </div>
      <div class="hero-content container">
        <h1 class="hero-title">${heroData.title}</h1>
        <p class="hero-subtitle">${heroData.subtitle}</p>
        <a href="${heroData.ctaLink}" class= "hero-cta">${heroData.ctaText}
        </a>
      </div>
    `;

    const bg = heroSection.querySelector('.parallax-bg');
    const content = heroSection.querySelector('.hero-content');

    // Movimiento fluido al hacer scroll
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY * 0.25;
      bg.style.transform = `translateY(${scrollY}px) scale(1.3)`;
      content.style.transform = `translateY(${scrollY * 0.2}px)`;
    });

    // Efecto 3D con movimiento del mouse
    heroSection.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      content.style.transform = `rotateY(${x}deg) rotateX(${-y}deg) translateZ(50px)`;
      bg.style.transform = `translateY(${window.scrollY * 0.25}px) rotateY(${x * 0.3}deg) scale(1.05)`;
    });

    // Reset suave cuando el mouse sale del hero
    heroSection.addEventListener('mouseleave', () => {
      content.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0)';
      bg.style.transform = 'translateY(0) scale(1.3)';
    });

  } catch (error) {
    console.error("Error al cargar el hero:", error);
  }
}

// Llamada automática al cargar la página
document.addEventListener("DOMContentLoaded", loadHero);
