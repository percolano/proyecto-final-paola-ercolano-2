/* =========================================================
   MENÚ RESPONSIVE
   Controla la apertura y cierre del menú de navegación móvil.
   ========================================================= */

(() => {
 "use strict";
const nav = document.querySelector("nav.menu");
const abrir = document.querySelector(".abrir");
const cerrar = document.querySelector(".cerrar");

/**
 * Abre o cierra el menú responsive.
 * @param {boolean} forceClose - Si es true, fuerza el cierre del menú.
 */
function toggleMenu(forceClose = false){
  if(!nav) return;

  if(forceClose) nav.classList.remove("desplegado");
  else nav.classList.toggle("desplegado");
}

/* Eventos para abrir y cerrar el menú */
if(abrir) abrir.addEventListener("click", () => toggleMenu(false));
if(cerrar) cerrar.addEventListener("click", () => toggleMenu(true));

/* Cierra el menú al hacer clic en cualquier enlace de navegación */
document.querySelectorAll("nav.menu a").forEach((a) => {
  a.addEventListener("click", () => toggleMenu(true));
});

/* =========================================================
   FAQ / ACORDEÓN
   Permite abrir y cerrar respuestas de forma independiente.
   ========================================================= */

const faqItems = document.querySelectorAll(".faq-item");

/* Evento de clic para mostrar u ocultar cada respuesta */
faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");

  button.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault(); // evita que se recargue la página
    alert("Formulario enviado correctamente");
    contactForm.reset();
  });
}

})();