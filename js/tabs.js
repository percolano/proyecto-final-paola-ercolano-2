/* =========================================================
   SISTEMA DE PESTAÑAS - SERVICIOS
   Muestra un panel de contenido según el botón seleccionado.
   ========================================================= */

(() => {
const tabsRoot = document.querySelector(".tabs");

if (tabsRoot) {
  const botones = tabsRoot.querySelectorAll("nav button");
  const paneles = tabsRoot.querySelectorAll(".panel");

  /* Recorre todos los botones de las pestañas */
  botones.forEach((boton, index) => {
    boton.addEventListener("click", () => {

      /* Desactiva todos los botones y paneles */
      botones.forEach((btn) => btn.classList.remove("activo"));
      paneles.forEach((panel) => panel.classList.remove("activo"));

      /* Activa el botón y el panel correspondiente */
      boton.classList.add("activo");
      paneles[index].classList.add("activo");
    });
  });
}
})();