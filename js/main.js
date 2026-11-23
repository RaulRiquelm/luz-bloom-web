/* ##### CARGA DE COMPONENTES HTML ##### */

async function cargarComponente(selector, archivo) {
  const contenedor = document.querySelector(selector);

  if (!contenedor) {
    console.error(`No se encontro el contenedor: ${selector}`);
    return;
  }

  try {
    const respuesta = await fetch(archivo);

    if (!respuesta.ok) {
      throw new error(`Error al cargar ${archivo}`);
    }

    const contenido = await respuesta.text();

    contenedor.innerHTML = contenido;
  } catch (error) {
    console.error(`Error cargando componente${archivo}`, error);
  }
}

/* ########### INICIALIZACION DE PLANTILLA ############# */

async function inicializarSitio() {
  await Promise.all([
    cargarComponente("#app-header", "components/header.html"),
    cargarComponente("#app-main", "components/main.html"),
    cargarComponente("#app-footer", "components/footer.html"),
  ]);

  inicializarMenuHeader();
  inicializarScrollReveal();
  inicializarValidacionFormulario();

  console.log("Luz & Bloom: componentes cargados correctamente");
} /* ########### MENÚ HAMBURGUESA ########### */

function inicializarMenuHeader() {
  const header = document.querySelector(".site-header");
  const boton = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#menu-principal");

  if (!header || !boton || !menu) return;

  const pantallaMovil = window.matchMedia("(max-width: 900px)");

  header.classList.add("js-enabled");

  function establecerEstado(abierto) {
    menu.classList.toggle("is-open", abierto);

    boton.setAttribute("aria-expanded", String(abierto));

    boton.setAttribute(
      "aria-label",
      abierto ? "Cerrar menú de navegación" : "Abrir menú de navegación",
    );
  }

  // Abrir o cerrar mediante el botón
  boton.addEventListener("click", () => {
    const abierto = boton.getAttribute("aria-expanded") === "true";

    establecerEstado(!abierto);
  });

  // Cerrar al seleccionar un enlace
  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      establecerEstado(false);
    });
  });

  // Cerrar con la tecla Escape
  document.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape") return;

    const estabaAbierto = boton.getAttribute("aria-expanded") === "true";

    if (estabaAbierto) {
      establecerEstado(false);
      boton.focus();
    }
  });

  // Cerrar al hacer clic fuera del encabezado
  document.addEventListener("click", (evento) => {
    if (!header.contains(evento.target)) {
      establecerEstado(false);
    }
  });

  // Restablecer al cambiar entre móvil y escritorio
  pantallaMovil.addEventListener("change", () => {
    establecerEstado(false);
  });

  // Estado inicial
  establecerEstado(false);
}

/*  NAVEGACIÓN DIRECTA */

document.addEventListener("click", function (event) {
  const enlace = event.target.closest("a[href^='#']");

  if (!enlace) return;

  const idDestino = enlace.getAttribute("href").substring(1);
  const destino = document.getElementById(idDestino);

  if (!destino) return;

  event.preventDefault();

  destino.scrollIntoView({
    behavior: "instant",
    block: "start",
  });
});

/* ############# EJECUCION ################ */

document.addEventListener("DOMContentLoaded", inicializarSitio);

/* SCROLL REVEAL - SISTEMA REUTILIZABL */

function inicializarScrollReveal() {
  const elementos = document.querySelectorAll(".reveal, .reveal-image");

  //  finalizamos si no existen elementos anidables
  if (!elementos.length) return;

  // Compatibilidad con navegadores que no soportan IntersectionObserver.
  if (!("IntersectionObserver" in window)) {
    elementos.forEach((elemento) => {
      elemento.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entradas, observer) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");

          observer.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.15,
    },
  );

  elementos.forEach((elemento) => {
    observer.observe(elemento);
  });
}
function inicializarValidacionFormulario() {
  const formulario = document.querySelector("#Formulario-contacto");

  if (!formulario) return;

  const nombre = formulario.querySelector("#nombre");
  const mensaje = formulario.querySelector("#mensaje");

  const nombreError = formulario.querySelector("#nombre-error");
  const mensajeError = formulario.querySelector("#mensaje-error");

  // Mostrar error en un campo
  // Mostrar error en un campo
  function mostrarError(campo, contenedorError, texto) {
    campo.classList.remove("input-valid");
    campo.classList.add("input-error");

    contenedorError.textContent = texto;
  }

  // Marcar campo como válido
  function marcarValido(campo, contenedorError) {
    campo.classList.remove("input-error");
    campo.classList.add("input-valid");

    contenedorError.textContent = "";
  }

  // Limpiar completamente el estado del campo
  function limpiarError(campo, contenedorError) {
    campo.classList.remove("input-error", "input-valid");

    contenedorError.textContent = "";
  }

  // Validar nombre
  function validarNombre() {
    const valor = nombre.value.trim();

    if (valor === "") {
      mostrarError(nombre, nombreError, "Debes ingresar tu nombre.");
      return false;
    }

    if (valor.length < 3) {
      mostrarError(
        nombre,
        nombreError,
        "Ingresa un nombre válido (mínimo 3 caracteres).",
      );
      return false;
    }

    limpiarError(nombre, nombreError);
    return true;
  }

  // Validar mensaje
  function validarMensaje() {
    const valor = mensaje.value.trim();

    if (valor === "") {
      mostrarError(mensaje, mensajeError, "Debes ingresar tu consulta.");
      return false;
    }

    if (valor.length < 10) {
      mostrarError(
        mensaje,
        mensajeError,
        "Tu consulta debe tener al menos 10 caracteres.",
      );
      return false;
    }

    limpiarError(mensaje, mensajeError);
    return true;
  }

  // Validar mientras el usuario escribe
  nombre.addEventListener("input", validarNombre);
  mensaje.addEventListener("input", validarMensaje);

  // Validar formulario al intentar enviarlo
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nombreValido = validarNombre();
    const mensajeValido = validarMensaje();

    if (!nombreValido || !mensajeValido) {
      return;
    }

    // Construir mensaje de WhatsApp
    const mensajeWhatsApp = `Hola, soy ${nombre.value.trim()}.

Me gustaría realizar una consulta a Luz & Bloom.

Mi consulta es:
${mensaje.value.trim()}

¡Muchas gracias!`;

    // Número de WhatsApp del negocio
    const numeroWhatsApp = "56930549400";

    // Codificar mensaje
    const mensajeCodificado = encodeURIComponent(mensajeWhatsApp);

    // Crear URL de WhatsApp
    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensajeCodificado}`;

    // Abrir WhatsApp
    window.open(urlWhatsApp, "_blank");

    // Limpiar formulario
    formulario.reset();

    // Limpiar estados visuales
    limpiarError(nombre, nombreError);
    limpiarError(mensaje, mensajeError);
  });
}
