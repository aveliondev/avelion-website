async function loadAboutData() {
  try {
    const res = await fetch('data/about.json');
    const data = await res.json();

    /* ---------------- HERO ---------------- */
    const hero = document.getElementById('about-hero');
    hero.innerHTML = `
      <div class="hero-bg">
        <img src="${data.hero.background}" id="hero-bg-img" alt="Fondo Hero">
      </div>
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <h1>${data.hero.title}</h1>
        <p>${data.hero.subtitle}</p>
      </div>
    `;

    /* ---------------- MISION Y VISION ---------------- */
    document.getElementById('mission-title').textContent = data.mission.title;
    document.getElementById('mission-description').innerHTML = data.mission.description;
    document.getElementById('vision-title').textContent = data.vision.title;
    document.getElementById('vision-description').innerHTML = data.vision.description;

    /* ---------------- VALORES ---------------- */
    const values = document.getElementById('values');
    const valuesBg = document.createElement('div');
    valuesBg.className = 'values-bg';
    valuesBg.style.backgroundImage = `url('${data.values.background}')`;
    values.appendChild(valuesBg);

    const valuesGrid = document.getElementById('values-grid');
    data.values.list.forEach(v => {
      const card = document.createElement('div');
      card.className = 'value-card';
      card.innerHTML = `<h3>${v.name}</h3><p>${v.description}</p>`;
      valuesGrid.appendChild(card);
    });

    /* ---------------- TEAM ---------------- */
    const teamGrid = document.getElementById('team-grid');
    data.team.forEach(member => {
      const div = document.createElement('div');
      div.className = 'team-card';
      div.innerHTML = `
        <img src="${member.image}" alt="${member.name}">
        <h3>${member.name}</h3>
        <p>${member.role}</p>
      `;
      teamGrid.appendChild(div);
    });

    /* ---------------- HISTORIA ---------------- */
    document.getElementById('history-title').textContent = data.history.title;
    document.getElementById('history-description').textContent = data.history.description;

    /* ---------------- CTA ---------------- */
    document.getElementById('cta-text').textContent = data.cta.text;
    const ctaButton = document.getElementById('cta-button');
    ctaButton.textContent = data.cta.button;
    ctaButton.href = data.cta.link;

    /* ---------------- PARALLAX HERO ---------------- */
    const heroImg = document.getElementById('hero-bg-img');
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      heroImg.style.transform = `translateY(${scrollY * 0.3}px) translateZ(-100px) scale(1.5)`;
    });

    /* ---------------- PARALLAX VALORES ---------------- */
    window.addEventListener('scroll', () => {
      const rect = values.getBoundingClientRect();
      const offset = rect.top * 0.3;
      valuesBg.style.transform = `translateY(${offset}px) translateZ(-150px) scale(1.5)`;
    });

  } catch (err) {
    console.error("Error cargando about.json:", err);
  }
}

document.addEventListener('DOMContentLoaded', loadAboutData);
