const textos = {
  es: {
    inicio: "Inicio",
    productos: "Productos",
    contacto: "Contacto",
    titulo: "Sandías y melones de Panamá para el mundo",
    subtitulo: "Fruta fresca, seleccionada y empacada para exportación.",
    nuestros: "Nuestros productos",
    sandia: "Sandía",
    melon: "Melón",
    pina: "Piña",
    descSandia: "Dulce, jugosa y de pulpa roja.",
    descMelon: "Aromático y de excelente sabor.",
    descPina: "Fresca y con el punto justo de dulzor.",
    cotizar: "Pida su cotización",
    enviar: "Enviar",
    nombre: "Nombre o empresa",
    correo: "Correo",
    cajas: "Cantidad de cajas",
    gracias: "Gracias. Recibimos su solicitud.",
    error: "No se pudo enviar. Intente de nuevo.",
    menuNosotros: "Nosotros",
    textoNosotros: "Seleccionamos y empacamos fruta panameña para mercados internacionales."
  },
  en: {
    inicio: "Home",
    productos: "Products",
    contacto: "Contact",
    titulo: "Watermelons and melons from Panama to the world",
    subtitulo: "Fresh fruit, carefully selected and packed for export.",
    nuestros: "Our products",
    sandia: "Watermelon",
    melon: "Melon",
    pina: "Pineapple",
    descSandia: "Sweet and juicy, with red flesh.",
    descMelon: "Fragrant and full of flavor.",
    descPina: "Fresh, with just the right sweetness.",
    cotizar: "Request a quote",
    enviar: "Send",
    nombre: "Name or company",
    correo: "Email",
    cajas: "Number of boxes",
    gracias: "Thank you. We received your request.",
    error: "Could not send. Please try again.",
    menuNosotros: "About us",
    textoNosotros: "We select and pack Panamanian fruit for international markets."
  },
  fr: {
    inicio: "Accueil",
    productos: "Produits",
    contacto: "Contact",
    titulo: "Pastèques et melons du Panama pour le monde",
    subtitulo: "Des fruits frais, sélectionnés et emballés pour l'exportation.",
    nuestros: "Nos produits",
    sandia: "Pastèque",
    melon: "Melon",
    pina: "Ananas",
    descSandia: "Sucrée et juteuse, à la chair rouge.",
    descMelon: "Parfumé et plein de saveur.",
    descPina: "Fraîche et sucrée juste comme il faut.",
    cotizar: "Demandez un devis",
    enviar: "Envoyer",
    nombre: "Nom ou entreprise",
    correo: "E-mail",
    cajas: "Nombre de caisses",
    gracias: "Merci. Nous avons reçu votre demande.",
    error: "Échec de l'envoi. Veuillez réessayer.",
    menuNosotros: "À propos",
    textoNosotros: "Nous sélectionnons et emballons des fruits panaméens pour les marchés internationaux."
  }
};

let idioma = "es";

function cambiarIdioma(nuevo) {
  idioma = nuevo;
  document.documentElement.lang = nuevo;
  document.querySelectorAll("[data-lang]").forEach(function (boton) {
    boton.classList.toggle("activo", boton.dataset.lang === nuevo);
  });

  // Cambia los textos
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.textContent = textos[nuevo][el.dataset.i18n];
  });

  // Cambia el texto gris de las casillas
  document.querySelectorAll("[data-ph]").forEach(function (el) {
    el.placeholder = textos[nuevo][el.dataset.ph];
  });

  document.getElementById("respuesta").textContent = "";
}

// Decide qué idioma mostrar al abrir la página
function detectarIdioma() {
  // 1. ¿El visitante ya eligió uno antes?
  const guardado = localStorage.getItem("idioma");
  if (textos[guardado]) return guardado;

  // 2. Si no, revisa los idiomas de su navegador
  for (const lengua of navigator.languages) {
    const codigo = lengua.slice(0, 2); // "es-PA" se convierte en "es"
    if (textos[codigo]) return codigo;
  }

  // 3. Si no tenemos su idioma, muestra inglés
  return "en";
}

// Se usa cuando el visitante pulsa un botón
function elegirIdioma(nuevo) {
  localStorage.setItem("idioma", nuevo);
  cambiarIdioma(nuevo);
}

cambiarIdioma(detectarIdioma());