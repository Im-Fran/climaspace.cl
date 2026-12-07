/** Menú del encabezado en móvil: abre y cierra el panel y deja el resto de la página inerte. */
export function initMobileNav() {
  const header = document.querySelector<HTMLElement>("header")!;
  const button = header.querySelector<HTMLButtonElement>(".menu-btn")!;
  const nav = header.querySelector<HTMLElement>("nav")!;
  const mobile = matchMedia("(max-width: 820px)");
  // Con el panel abierto solo el menú y su botón reciben foco: el resto queda inerte (sin Tab, lector de pantalla ni clics).
  const behind = document.querySelectorAll<HTMLElement>("main, footer, .float, .brand, header .btn-wa");

  function set(open: boolean) {
    header.classList.toggle("open", open);
    document.documentElement.classList.toggle("menu-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    behind.forEach((el) => (el.inert = open));
    // Los enlaces van antes del botón en el DOM: se lleva el foco al primero para que Tab recorra el menú.
    if (open) nav.querySelector("a")!.focus();
  }

  button.addEventListener("click", () => set(!header.classList.contains("open")));
  nav.addEventListener("click", (e) => {
    if ((e.target as Element).closest("a")) set(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !header.classList.contains("open")) return;
    set(false);
    button.focus();
  });
  // Al pasar a escritorio con el panel abierto (rotar el teléfono, por ejemplo) se limpia el estado.
  mobile.addEventListener("change", () => !mobile.matches && set(false));
}
