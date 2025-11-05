document.addEventListener("DOMContentLoaded", async () => {
    const contactSection = document.getElementById("contact");

    // Cargar JSON
    const res = await fetch("data/contact.json");
    const data = await res.json();

    // Crear contenedor del fondo
    const bgDiv = document.createElement("div");
    bgDiv.className = "contact-bg";
    bgDiv.style.backgroundImage = `url('${data.background}')`;
    contactSection.appendChild(bgDiv);

    // Crear tarjeta de contacto
    const container = document.createElement("section");
    container.className = "contact-container";
    container.innerHTML = `
        <h2>${data.title}</h2>
        <p class="subtitle">${data.subtitle}</p>
        <p class="description">${data.description}</p>
        <form id="contactForm" class="contact-form">
            <div class="form-group">
                <label for="name">${data.form.name.label}</label>
                <input type="text" id="name" name="name" placeholder="${data.form.name.placeholder}" required>
            </div>
            <div class="form-group">
                <label for="email">${data.form.email.label}</label>
                <input type="email" id="email" name="email" placeholder="${data.form.email.placeholder}" required>
            </div>
            <div class="form-group">
                <label for="subject">${data.form.subject.label}</label>
                <input type="text" id="subject" name="subject" placeholder="${data.form.subject.placeholder}" required>
            </div>
            <div class="form-group">
                <label for="message">${data.form.message.label}</label>
                <textarea id="message" name="message" placeholder="${data.form.message.placeholder}" rows="5" required></textarea>
            </div>
            <button type="submit">${data.form.button}</button>
            <p class="form-feedback" id="formFeedback"></p>
        </form>
    `;
    contactSection.appendChild(container);

    // Parallax 3D ligero
    document.addEventListener("mousemove", (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20; // rotación horizontal
        const y = (e.clientY / window.innerHeight - 0.5) * 20; // rotación vertical
        bgDiv.style.transform = `translate(-50%, -50%) rotateX(${-y}deg) rotateY(${x}deg) scale(1.1)`;
    });

    // Validación formulario
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        if (![...formData.values()].every(val => val.trim() !== "")) {
            feedback.textContent = data.errorMessage;
            feedback.classList.add("error");
            feedback.classList.remove("success");
            return;
        }

        setTimeout(() => {
            feedback.textContent = data.successMessage;
            feedback.classList.add("success");
            feedback.classList.remove("error");
            form.reset();
        }, 500);
    });
});
