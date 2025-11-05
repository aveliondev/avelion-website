/* ============================================================
   Avelion Developers - Utilidades Globales
   ------------------------------------------------------------
   Contiene funciones reutilizables para animaciones, parallax,
   carga de datos, logs de depuración y helpers generales.
============================================================= */

/**
 * Aplica efecto parallax a un elemento
 * @param {HTMLElement} element - Elemento a mover
 * @param {number} factor - Factor de movimiento (0.3 - 0.8 recomendado)
 */
function applyParallax(element, factor = 0.5) {
    if (!element) return;
    window.addEventListener('scroll', () => {
        const offset = window.scrollY * factor;
        element.style.transform = `translateY(${offset}px)`;
    });
}

/**
 * Carga un archivo JSON desde la carpeta /data/
 * @param {string} filename - Nombre del archivo (sin la ruta)
 * @returns {Promise<any>} - Retorna los datos parseados o lanza error
 */
async function loadJSON(filename) {
    try {
        const res = await fetch(`data/${filename}`);
        if (!res.ok) throw new Error(`Error al cargar ${filename}`);
        return await res.json();
    } catch (error) {
        console.error(`❌ ${error.message}`);
        return null;
    }
}

/**
 * Muestra logs solo en modo desarrollo
 * @param {string} message
 * @param {any} data
 */
function devLog(message, data = null) {
    const devMode = true; // cambia a false para producción
    if (devMode) console.log(`🧠 ${message}`, data || "");
}

/**
 * Detecta si el usuario está en móvil
 * @returns {boolean}
 */
function isMobile() {
    return window.innerWidth <= 768;
}
