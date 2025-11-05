/* ============================================================
   Avelion Developers - VALUE.JS
   ------------------------------------------------------------
   Carga dinámica de contenido y efecto parallax 3D
   + navegación hacia about.html
============================================================= */

function loadValue() {
  fetch('data/value.json')
    .then(res => res.json())
    .then(data => {
      // Asignar contenido
      document.getElementById('value-title').textContent = data.title;
      document.getElementById('value-subtitle').textContent = data.subtitle;

      const cardsContainer = document.getElementById('value-cards');
      cardsContainer.innerHTML = '';

      data.cards.forEach(card => {
        const cardElem = document.createElement('div');
        cardElem.classList.add('value-card');
        cardElem.innerHTML = `
          <img src="assets/images/icons/${card.icon}" alt="${card.title}">
          <h3>${card.title}</h3>
          <p>${card.description}</p>
        `;
        cardsContainer.appendChild(cardElem);
      });

      // Fondo parallax
      const bgImg = document.querySelector('.value-parallax-bg');
      bgImg.src = `assets/images/value/${data.backgroundImage}`;

      // Efecto Parallax 3D con movimiento del mouse
      document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;
        bgImg.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1.5)`;
      });

      // Navegación al About (click en el título)
      const valueTitle = document.getElementById('value-title');
      valueTitle.style.cursor = 'pointer';
      valueTitle.addEventListener('click', () => {
        window.location.href = 'about.html';
      });
    })
    .catch(err => console.error('Error cargando Value:', err));
}

// Inicializar cuando cargue el DOM
document.addEventListener('DOMContentLoaded', loadValue);
