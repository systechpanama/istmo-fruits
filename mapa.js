// Mapa animado de destinos (usa la librería Leaflet y los datos de config.js)
(function () {
  Object.assign(textos.es, { mapaTitulo: "Nuestros destinos", mapaNota: "Rutas ilustrativas de ejemplo." });
  Object.assign(textos.en, { mapaTitulo: "Our destinations", mapaNota: "Illustrative sample routes." });
  Object.assign(textos.fr, { mapaTitulo: "Nos destinations", mapaNota: "Itinéraires fictifs à titre d'exemple." });
  cambiarIdioma(idioma);
  if (!window.L) return console.log("No cargó la librería del mapa (Leaflet)");

  const mapa = L.map("mapa", { scrollWheelZoom: false });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap" }).addTo(mapa);
  const origen = EMPRESA.origen.punto;
  const todos = [origen].concat(EMPRESA.destinos.map(function (d) { return d.punto; }));
  mapa.fitBounds(todos, { padding: [30, 30] });
  L.circleMarker(origen, { radius: 9, color: EMPRESA.colorAcento, fillOpacity: 1 })
    .addTo(mapa).bindTooltip(EMPRESA.origen.nombre, { permanent: true });

  const barcos = [];
  const botones = document.getElementById("destinos");
  EMPRESA.destinos.forEach(function (d, n) {
    const ruta = [];
    const curva = Math.min(18, Math.abs(d.punto[1] - origen[1]) / 6 + 3);
    for (let i = 0; i <= 100; i++) {
      const t = i / 100;
      ruta.push([origen[0] + (d.punto[0] - origen[0]) * t + Math.sin(Math.PI * t) * curva,
                 origen[1] + (d.punto[1] - origen[1]) * t]);
    }
    L.polyline(ruta, { color: EMPRESA.colorPrincipal, weight: 2, className: "ruta" }).addTo(mapa);
    const marca = L.circleMarker(d.punto, { radius: 6, color: EMPRESA.colorPrincipal, fillOpacity: 1 })
      .addTo(mapa).bindTooltip(d.nombre);
    barcos.push({ ruta: ruta, desfase: n / EMPRESA.destinos.length,
      punto: L.circleMarker(origen, { radius: 5, color: "#fff", fillColor: EMPRESA.colorAcento, fillOpacity: 1 }).addTo(mapa) });
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = d.nombre;
    b.addEventListener("click", function () {
      mapa.flyTo(d.punto, 5);
      marca.openTooltip();
    });
    botones.appendChild(b);
  });
  const todo = document.createElement("button");
  todo.type = "button";
  todo.textContent = "🌎";
  todo.setAttribute("aria-label", "Ver todos");
  todo.addEventListener("click", function () { mapa.flyToBounds(todos, { padding: [30, 30] }); });
  botones.appendChild(todo);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  function navegar(ahora) {
    barcos.forEach(function (b) {
      const t = (ahora / 6000 + b.desfase) % 1;
      b.punto.setLatLng(b.ruta[Math.floor(t * 100)]);
    });
    requestAnimationFrame(navegar);
  }
  requestAnimationFrame(navegar);
})();
