Object.assign(textos.es, { calTitulo: "Calendario de cosecha", calNota: "En verde: meses disponibles (datos de ejemplo).",
  faqTitulo: "Preguntas frecuentes", p1: "¿Cuál es el pedido mínimo?", r1: "Un contenedor refrigerado.",
  p2: "¿Cómo se envía la fruta?", r2: "Por vía marítima, con temperatura controlada." });
Object.assign(textos.en, { calTitulo: "Harvest calendar", calNota: "In green: available months (sample data).",
  faqTitulo: "Frequently asked questions", p1: "What is the minimum order?", r1: "One refrigerated container.",
  p2: "How is the fruit shipped?", r2: "By sea, with controlled temperature." });
Object.assign(textos.fr, { calTitulo: "Calendrier des récoltes", calNota: "En vert : mois disponibles (données d'exemple).",
  faqTitulo: "Questions fréquentes", p1: "Quelle est la commande minimale ?", r1: "Un conteneur réfrigéré.",
  p2: "Comment les fruits sont-ils expédiés ?", r2: "Par voie maritime, à température contrôlée." });

// Meses disponibles: 0 = enero, 11 = diciembre
const temporadas = {
  sandia: [11, 0, 1, 2, 3],
  melon: [0, 1, 2, 3],
  pina: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
};
let frutaElegida = "sandia";

function dibujarCalendario() {
  const caja = document.getElementById("meses");
  caja.innerHTML = "";
  for (let i = 0; i < 12; i++) {
    const mes = document.createElement("div");
    mes.textContent = new Date(2026, i, 1).toLocaleDateString(idioma, { month: "short" });
    if (temporadas[frutaElegida].includes(i)) mes.className = "disponible";
    mes.style.animationDelay = i * 0.05 + "s";
    caja.appendChild(mes);
  }
  document.querySelectorAll("[data-fruta]").forEach(function (b) {
    b.classList.toggle("activa", b.dataset.fruta === frutaElegida);
  });
}

document.querySelectorAll("[data-fruta]").forEach(function (boton) {
  boton.addEventListener("click", function () {
    frutaElegida = boton.dataset.fruta;
    dibujarCalendario();
  });
});

// Redibuja los meses cuando cambia el idioma
new MutationObserver(dibujarCalendario)
  .observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

cambiarIdioma(idioma);
dibujarCalendario();