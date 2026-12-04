// Aplica los datos de config.js a la página
(function () {
  document.title = EMPRESA.tituloPestana;
  const marca = document.querySelector("header h2");
  if (marca) marca.textContent = EMPRESA.nombre;
  const wa = document.querySelector(".whatsapp");
  if (wa) wa.href = "https://wa.me/" + EMPRESA.whatsapp;
  const estilo = document.createElement("style");
  estilo.textContent =
    "header, footer, .pestanas button.activa { background: " + EMPRESA.colorPrincipal + "; }" +
    ".boton:not(.claro), form button, .idiomas button.activo { background: " + EMPRESA.colorAcento + "; }";
  document.head.appendChild(estilo);
})();
