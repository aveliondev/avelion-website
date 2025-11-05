document.addEventListener('DOMContentLoaded', () => {
  fetch('data/footer.json')
    .then(res => res.json())
    .then(data => renderFooter(data))
    .catch(err => console.error('Error al cargar footer:', err));
});

function renderFooter(data) {
  const footer = document.getElementById('footer');
  footer.innerHTML = `
    <div class="footer-container">
      <div class="footer-brand">
        <img src="${data.brand.logo}" alt="${data.brand.name}" class="footer-logo">
        <h3>${data.brand.name}</h3>
        <p>${data.brand.tagline}</p>
      </div>

      <div class="footer-nav">
        <h4>Navegación</h4>
        <ul>
          ${data.links.nav.map(item => `<li><a href="${item.link}">${item.label}</a></li>`).join('')}
        </ul>
      </div>

      <div class="footer-contact">
        <h4>Contacto</h4>
        <p><a href="mailto:${data.contact.email}">${data.contact.email}</a></p>
        <p>${data.contact.phone}</p>
        <p>${data.contact.address}</p>
        <div class="footer-social">
          ${data.links.social.map(s => `
            <a href="${s.link}" target="_blank">
              <img src="${s.icon}" alt="Red social">
            </a>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="footer-legal">
      <p>${data.legal.text}</p>
      <p>
        <a href="${data.legal.policy.link}">${data.legal.policy.label}</a> |
        <a href="${data.legal.terms.link}">${data.legal.terms.label}</a>
      </p>
    </div>
  `;
}
