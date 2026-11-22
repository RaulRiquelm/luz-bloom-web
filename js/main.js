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

  inicializarScrollReveal();

  console.log("Luz & Bloom: componentes cargados correctamente");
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

/*  NAVEGACIÓN ENTRE VISTAS */

/* function navegarVista(idVista) {
  const vistas = document.querySelectorAll(".view");
  const vistaDestino = document.getElementById(idVista);

  if (!vistaDestino) {
    console.warn(`No se encontró la vista: ${idVista}`);
    return;
  }

  vistas.forEach((vista) => {
    vista.classList.remove("view--active");
  });

  vistaDestino.classList.add("view--active");
} */

/* EVENTOS DE NAVEGACIÓN */

/* document.addEventListener("click", function (event) {

    const enlace = event.target.closest("a[href^='#']");

    if (!enlace) return;

    const idDestino = enlace.getAttribute("href").substring(1);
    const elementoDestino = document.getElementById(idDestino);

    if (!elementoDestino) return;

    const vista = elementoDestino.closest(".view");

    if (!vista) return;

    event.preventDefault();

    navegarVista(vista.id);

}); */

/* ############# EJECUCION ################ */

document.addEventListener("DOMContentLoaded", inicializarSitio);

/* ========================================
   SCROLL REVEAL - SISTEMA REUTILIZABLE
======================================== */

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
