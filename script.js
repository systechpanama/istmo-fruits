const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // evita que la página se recargue
  const nombre = document.getElementById("nombre").value;
  const cajas = document.getElementById("cajas").value;
  document.getElementById("respuesta").textContent = textos[idioma].gracias;
  formulario.reset();
});

const textos = {
  es: {
    inicio: "Inicio", productos: "Productos", contacto: "Contacto",
    titulo: "Sandías y melones de Panamá para el mundo",
    subtitulo: "Fruta fresca, seleccionada y empacada para exportación.",
    nuestros: "Nuestros productos",
    sandia: "Sandía", melon: "Melón", pina: "Piña",
    cotizar: "Pida su cotización", enviar: "Enviar",
    nombre: "Nombre o empresa", correo: "Correo", cajas: "Cantidad de cajas",
    gracias: "Gracias. Recibimos su solicitud."
  },
  en: {
    inicio: "Home", productos: "Products", contacto: "Contact",
    titulo: "Watermelons and melons from Panama to the world",
    subtitulo: "Fresh fruit, carefully selected and packed for export.",
    nuestros: "Our products",
    sandia: "Watermelon", melon: "Melon", pina: "Pineapple",
    cotizar: "Request a quote", enviar: "Send",
    nombre: "Name or company", correo: "Email", cajas: "Number of boxes",
    gracias: "Thank you. We received your request."
  },
  fr: {
    inicio: "Accueil", productos: "Produits", contacto: "Contact",
    titulo: "Pastèques et melons du Panama pour le monde",
    subtitulo: "Des fruits frais, sélectionnés et emballés pour l'exportation.",
    nuestros: "Nos produits",
    sandia: "Pastèque", melon: "Melon", pina: "Ananas",
    cotizar: "Demandez un devis", enviar: "Envoyer",
    nombre: "Nom ou entreprise", correo: "E-mail", cajas: "Nombre de caisses",
    gracias: "Merci. Nous avons reçu votre demande."
  }
};

let idioma = "es";

function cambiarIdioma(nuevo) {
  idioma = nuevo;
  document.documentElement.lang = nuevo;
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.textContent = textos[nuevo][el.dataset.i18n];
  });
  document.querySelectorAll("[data-ph]").forEach(function (el) {
    el.placeholder = textos[nuevo][el.dataset.ph];
  });
  document.getElementById("respuesta").textContent = "";
}