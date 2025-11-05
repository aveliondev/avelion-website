/* ===========================
   CTA.JS
=========================== */

function loadCTA() {
  fetch('data/cta.json')
    .then(res => res.json())
    .then(data => {
      document.getElementById('cta-title').textContent = data.title;
      document.getElementById('cta-subtitle').textContent = data.subtitle;
      document.getElementById('cta-button-main').textContent = data.buttonMain;
      document.getElementById('cta-button-secondary').textContent = data.buttonSecondary;
    })
    .catch(err => console.error('Error cargando CTA:', err));
}
document.querySelector('.cta-section').addEventListener('mousemove', e => {
  const cta = e.currentTarget;
  const x = (e.clientX / window.innerWidth) * 100;
  const y = (e.clientY / window.innerHeight) * 100;
  cta.style.setProperty('--x', `${x}%`);
  cta.style.setProperty('--y', `${y}%`);
});
