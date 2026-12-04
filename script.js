// Pegue aquí sus datos de Supabase, entre las comillas
const URL_PROYECTO = "https://inpckvrthyilhgbdfllm.supabase.co";
const CLAVE = "sb_publishable_wszyTumZXjUtbOD9FEDn-A_WHk99D_w";

// Solo se conecta si ya pegó una dirección válida
let db = null;
if (URL_PROYECTO.startsWith("https://")) {
  db = supabase.createClient(URL_PROYECTO, CLAVE);
}

const formulario = document.getElementById("formulario");
const respuesta = document.getElementById("respuesta");

formulario.addEventListener("submit", async function (evento) {
  evento.preventDefault(); // evita que la página se recargue

  if (!db) {
    console.log("Falta pegar los datos de Supabase en script.js");
    respuesta.textContent = textos[idioma].error;
    return;
  }

  const { error } = await db.from("cotizaciones").insert({
    nombre: document.getElementById("nombre").value,
    correo: document.getElementById("correo").value,
    fruta: document.getElementById("fruta").value,
    cajas: Number(document.getElementById("cajas").value),
    idioma: idioma
  });

  if (error) {
    console.log(error);
    respuesta.textContent = textos[idioma].error;
  } else {
    respuesta.textContent = textos[idioma].gracias;
    formulario.reset();
  }
});