const $ = function (id) { return document.getElementById(id); };
const aviso = $("aviso");
let db = null, editando = null, ocupado = false;
if (EMPRESA.supabaseUrl.startsWith("https://")) db = supabase.createClient(EMPRESA.supabaseUrl, EMPRESA.supabaseClave);
else aviso.textContent = "Falta pegar los datos de Supabase en config.js";

const campos = ["titulo_es","corta_es","larga_es","titulo_en","corta_en","larga_en","titulo_fr","corta_fr","larga_fr"];

async function revisarSesion() {
  const { data } = await db.auth.getSession();
  const dentro = data.session !== null;
  $("login").hidden = dentro;
  $("panel").hidden = !dentro;
  if (dentro) cargar();
}

function limpiar() {
  editando = null;
  $("post").reset();
  $("modo").textContent = "Nueva publicación";
  $("guardar").textContent = "Publicar";
  $("cancelar").hidden = true;
}

function boton(nombre, accion) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = nombre;
  b.addEventListener("click", accion);
  return b;
}

// Nombre del archivo dentro del almacén de fotos
const archivoDe = function (url) { return url.split("/galeria/").pop(); };

async function cargar() {
  const { data, error } = await db.from("publicaciones").select("*").order("creado", { ascending: false });
  if (error) { aviso.textContent = "No se pudo cargar: " + error.message; return; }
  $("lista").innerHTML = "";
  data.forEach(function (p) {
    const fila = document.createElement("div");
    fila.className = "fila";
    const img = document.createElement("img");
    img.src = p.imagen;
    img.alt = "";
    const titulo = document.createElement("strong");
    titulo.textContent = p.titulo_es + (p.publicado ? "" : " (oculta)");
    fila.append(img, titulo,
      boton("Editar", function () {
        editando = p;
        campos.forEach(function (c) { $(c).value = p[c]; });
        $("publicado").checked = p.publicado;
        $("foto").value = "";
        $("modo").textContent = "Editando publicación";
        $("guardar").textContent = "Guardar cambios";
        $("cancelar").hidden = false;
        $("post").scrollIntoView({ behavior: "smooth" });
      }),
      boton(p.publicado ? "Ocultar" : "Mostrar", async function () {
        const r = await db.from("publicaciones").update({ publicado: !p.publicado }).eq("id", p.id);
        if (r.error) aviso.textContent = r.error.message; else cargar();
      }),
      boton("Eliminar", async function (e) {
        const b = e.target;
        if (b.textContent !== "¿Seguro?") { b.textContent = "¿Seguro?"; return; }
        const r = await db.from("publicaciones").delete().eq("id", p.id).select();
        if (r.error || !r.data.length) { aviso.textContent = "No se pudo eliminar."; return; }
        await db.storage.from("galeria").remove([archivoDe(p.imagen)]);
        if (editando && editando.id === p.id) limpiar();
        aviso.textContent = "Publicación eliminada.";
        cargar();
      }));
    $("lista").appendChild(fila);
  });
}

$("post").addEventListener("submit", async function (e) {
  e.preventDefault();
  if (ocupado) return;
  const foto = $("foto").files[0];
  if (!editando && !foto) { aviso.textContent = "Elija una foto."; return; }
  if (foto && foto.size > 5242880) { aviso.textContent = "La foto pesa más de 5 MB."; return; }
  ocupado = true;
  $("guardar").disabled = true;
  aviso.textContent = "Guardando...";
  try {
    const datos = { publicado: $("publicado").checked };
    campos.forEach(function (c) { datos[c] = $(c).value.trim(); });
    let nuevo = null;
    if (foto) {
      nuevo = Date.now() + "." + foto.type.split("/")[1];
      const subida = await db.storage.from("galeria").upload(nuevo, foto);
      if (subida.error) throw subida.error;
      datos.imagen = db.storage.from("galeria").getPublicUrl(nuevo).data.publicUrl;
    }
    const r = editando
      ? await db.from("publicaciones").update(datos).eq("id", editando.id).select()
      : await db.from("publicaciones").insert(datos).select();
    if (r.error || !r.data.length) {
      if (nuevo) await db.storage.from("galeria").remove([nuevo]);
      throw r.error || new Error("Su usuario no tiene permiso.");
    }
    if (editando && nuevo) await db.storage.from("galeria").remove([archivoDe(editando.imagen)]);
    limpiar();
    aviso.textContent = "Guardado correctamente.";
    cargar();
  } catch (error) {
    aviso.textContent = "No se pudo guardar: " + error.message;
  } finally {
    ocupado = false;
    $("guardar").disabled = false;
  }
});

$("cancelar").addEventListener("click", limpiar);
$("login").addEventListener("submit", async function (e) {
  e.preventDefault();
  if (!db) return;
  const { error } = await db.auth.signInWithPassword({ email: $("correo").value, password: $("clave").value });
  if (error) { aviso.textContent = "Correo o contraseña incorrectos."; return; }
  aviso.textContent = "";
  $("login").reset();
  revisarSesion();
});
$("salir").addEventListener("click", async function () {
  await db.auth.signOut();
  limpiar();
  $("lista").innerHTML = "";
  revisarSesion();
});
if (db) revisarSesion();
