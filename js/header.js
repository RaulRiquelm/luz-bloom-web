
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const boton = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#menu-principal");

  if (!header || !boton || !menu) return;

  const pantallaMovil = window.matchMedia(
    "(max-width: 900px)"
  );

  header.classList.add("js-enabled");

  function establecerEstado(abierto) {
    menu.classList.toggle("is-open", abierto);

    boton.setAttribute(
      "aria-expanded",
      String(abierto)
    );

    boton.setAttribute(
      "aria-label",
      abierto
        ? "Cerrar menú de navegación"
        : "Abrir menú de navegación"
    );
  }

  // Abrir o cerrar mediante el botón

  boton.addEventListener("click", () => {
    const abierto =
      boton.getAttribute("aria-expanded") === "true";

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

    const estabaAbierto =
      boton.getAttribute("aria-expanded") === "true";

    if (estabaAbierto) {
      establecerEstado(false);
      boton.focus();
    }
  });

  // Cerrar si se hace clic fuera del encabezado

  document.addEventListener("click", (evento) => {
    if (!header.contains(evento.target)) {
      establecerEstado(false);
    }
  });

  // Restablecer al cambiar de móvil a escritorio

  pantallaMovil.addEventListener("change", () => {
    establecerEstado(false);
  });

  establecerEstado(false);
});
