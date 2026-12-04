// Galería de publicaciones (usa la conexión "db" de script.js)
(function () {
  Object.assign(textos.es, { galTitulo: "Galería", galVacia: "Pronto publicaremos novedades.", cerrar: "Cerrar" });
  Object.assign(textos.en, { galTitulo: "Gallery", galVacia: "News coming soon.", cerrar: "Close" });
  Object.assign(textos.fr, { galTitulo: "Galerie", galVacia: "Des nouvelles arrivent bientôt.", cerrar: "Fermer" });

  const caja = document.getElementById("publicaciones");
  let lista = [];

  const ventana = document.createElement("dialog");
  ventana.className = "ampliada";
  ventana.innerHTML = '<button type="button" class="cerrar"></button><img alt=""><div><h3></h3><p></p></div>';
  document.body.appendChild(ventana);
  ventana.querySelector(".cerrar").addEventListener("click", function () { ventana.close(); });
  ventana.addEventListener("click", function (e) { if (e.target === ventana) ventana.close(); });

  // Si falta la traducción, muestra el español
  const texto = function (p, campo) { return p[campo + "_" + idioma] || p[campo + "_es"]; };

  function crear(etiqueta, contenido) {
    const el = document.createElement(etiqueta);
    el.textContent = contenido;
    return el;
  }

  function abrir(p) {
    const img = ventana.querySelector("img");
    img.src = p.imagen;
    img.alt = texto(p, "titulo");
    ventana.querySelector("h3").textContent = texto(p, "titulo");
    ventana.querySelector("p").textContent = texto(p, "larga") || texto(p, "corta");
    ventana.querySelector(".cerrar").textContent = "✕ " + textos[idioma].cerrar;
    ventana.showModal();
  }

  function dibujar() {
    caja.innerHTML = "";
    if (!lista.length) caja.appendChild(crear("p", textos[idioma].galVacia));
    lista.forEach(function (p) {
      const post = document.createElement("button");
      post.type = "button";
      post.className = "post";
      const img = document.createElement("img");
      img.src = p.imagen;
      img.alt = texto(p, "titulo");
      img.loading = "lazy";
      post.append(img, crear("strong", texto(p, "titulo")), crear("span", texto(p, "corta")));
      post.addEventListener("click", function () { abrir(p); });
      caja.appendChild(post);
    });
  }

  async function cargar() {
    if (db) {
      const { data, error } = await db.from("publicaciones").select("*")
        .eq("publicado", true).order("creado", { ascending: false });
      if (error) console.log(error); else lista = data;
    }
    dibujar();
  }

  new MutationObserver(dibujar).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  cambiarIdioma(idioma);
  cargar();
})();
