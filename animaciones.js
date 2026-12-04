// Textos nuevos (no tiene que tocar idiomas.js)
Object.assign(textos.es, { cifraHa: "Hectáreas cultivadas", cifraPaises: "Países de destino",
  cifraCont: "Contenedores al año", cifraNota: "Cifras de ejemplo de una empresa ficticia." });
Object.assign(textos.en, { cifraHa: "Hectares farmed", cifraPaises: "Destination countries",
  cifraCont: "Containers per year", cifraNota: "Sample figures from a fictional company." });
Object.assign(textos.fr, { cifraHa: "Hectares cultivés", cifraPaises: "Pays de destination",
  cifraCont: "Conteneurs par an", cifraNota: "Chiffres d'exemple d'une entreprise fictive." });
cambiarIdioma(idioma);

const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Encabezado compacto al bajar
const encabezado = document.querySelector("header");
window.addEventListener("scroll", function () {
  encabezado.classList.toggle("compacto", window.scrollY > 50);
});

// Los números cuentan desde cero
function contar(elemento) {
  const meta = Number(elemento.dataset.meta);
  const inicio = performance.now();
  function avanzar(ahora) {
    const progreso = Math.max(0, Math.min((ahora - inicio) / 1500, 1));
    elemento.textContent = Math.round(meta * progreso);
    if (progreso < 1) requestAnimationFrame(avanzar);
  }
  requestAnimationFrame(avanzar);
}

// Detecta cuando algo aparece en pantalla
const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (!entrada.isIntersecting) return;
    const el = entrada.target;
    if (el.dataset.meta) {
      contar(el);
    } else {
      el.animate(
        [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 800, easing: "ease-out" }
      );
    }
    observador.unobserve(el);
  });
}, { threshold: 0.2 });

if (!sinMovimiento) {
  document.querySelectorAll("section h2, .tarjeta, #formulario, .numero").forEach(function (el) {
    observador.observe(el);
  });
}