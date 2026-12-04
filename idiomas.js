<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Istmo Fruits | Exportadora de frutas</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>

  <header>
    <h2>Istmo Fruits</h2>
    <nav>
      <a href="#inicio" data-i18n="inicio">Inicio</a>
      <a href="#productos" data-i18n="productos">Productos</a>
      <a href="#contacto" data-i18n="contacto">Contacto</a>
    </nav>
    <div class="idiomas">
      <button type="button" onclick="cambiarIdioma('es')">ES</button>
      <button type="button" onclick="cambiarIdioma('en')">EN</button>
      <button type="button" onclick="cambiarIdioma('fr')">FR</button>
    </div>
  </header>

  <section id="inicio">
    <h1 data-i18n="titulo">Sandías y melones de Panamá para el mundo</h1>
    <p data-i18n="subtitulo">Fruta fresca, seleccionada y empacada para exportación.</p>
  </section>

  <section id="productos">
    <h2 data-i18n="nuestros">Nuestros productos</h2>
    <div class="tarjetas">
      <article class="tarjeta">
        <div class="icono">🍉</div>
        <h3 data-i18n="sandia">Sandía</h3>
        <p data-i18n="descSandia">Dulce, jugosa y de pulpa roja.</p>
      </article>
      <article class="tarjeta">
        <div class="icono">🍈</div>
        <h3 data-i18n="melon">Melón</h3>
        <p data-i18n="descMelon">Aromático y de excelente sabor.</p>
      </article>
      <article class="tarjeta">
        <div class="icono">🍍</div>
        <h3 data-i18n="pina">Piña</h3>
        <p data-i18n="descPina">Fresca y con el punto justo de dulzor.</p>
      </article>
    </div>
  </section>

  <section id="contacto">
    <h2 data-i18n="cotizar">Pida su cotización</h2>
    <form id="formulario">
      <input id="nombre" data-ph="nombre" placeholder="Nombre o empresa" maxlength="80" required>
      <input id="correo" type="email" data-ph="correo" placeholder="Correo" maxlength="100" required>
      <select id="fruta">
        <option value="sandia" data-i18n="sandia">Sandía</option>
        <option value="melon" data-i18n="melon">Melón</option>
        <option value="pina" data-i18n="pina">Piña</option>
      </select>
      <input id="cajas" type="number" min="1" step="1" data-ph="cajas" placeholder="Cantidad de cajas" required>
      <button type="submit" data-i18n="enviar">Enviar</button>
    </form>
    <p id="respuesta"></p>
  </section>

  <footer>
    <p>Empresa ficticia. Sitio de demostración.</p>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>
  <script src="idiomas.js"></script>
  <script src="script.js"></script>
</body>
</html>