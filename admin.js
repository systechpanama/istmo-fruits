const URL_PROYECTO = "https://inpckvrthyilhgbdfllm.supabase.co";
const CLAVE = "sb_publishable_wszyTumZXjUtbOD9FEDn-A_WHk99D_w";
const db = supabase.createClient(URL_PROYECTO, CLAVE);

const login = document.getElementById("login");
const panel = document.getElementById("panel");
const aviso = document.getElementById("aviso");
const filas = document.getElementById("filas");

async function revisarSesion() {
  const { data } = await db.auth.getSession();
  const dentro = data.session !== null;
  login.hidden = dentro;
  panel.hidden = !dentro;
  if (dentro) cargar();
}

async function cargar() {
  const { data, error } = await db.from("cotizaciones")
    .select("*").order("creado", { ascending: false });

  if (error) {
    aviso.textContent = "No se pudieron cargar los datos.";
    console.log(error);
    return;
  }

  aviso.textContent = data.length + " cotizaciones";
  filas.innerHTML = "";

  data.forEach(function (c) {
    const fila = document.createElement("tr");
    const fecha = new Date(c.creado).toLocaleString("es-PA");
    [fecha, c.nombre, c.correo, c.fruta, c.cajas, c.idioma].forEach(function (valor) {
      const celda = document.createElement("td");
      celda.textContent = valor; // textContent evita que inyecten código
      fila.appendChild(celda);
    });
    filas.appendChild(fila);
  });
}

login.addEventListener("submit", async function (evento) {
  evento.preventDefault();
  const { error } = await db.auth.signInWithPassword({
    email: document.getElementById("correo").value,
    password: document.getElementById("clave").value
  });
  if (error) {
    aviso.textContent = "Correo o contraseña incorrectos.";
    return;
  }
  login.reset();
  revisarSesion();
});

document.getElementById("salir").addEventListener("click", async function () {
  await db.auth.signOut();
  filas.innerHTML = "";
  aviso.textContent = "";
  revisarSesion();
});

revisarSesion();