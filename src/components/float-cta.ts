/** El botón flotante de WhatsApp solo aparece cuando no hay otro botón de WhatsApp a la vista. */
export function initFloatCta() {
  const cta = document.querySelector<HTMLElement>(".float")!;
  const covered = new Set<Element>();
  // El margen superior descuenta el header sticky (68 px) más un poco: al saltar a un ancla queda
  // una franja de la sección anterior bajo el header que no debe contar como "a la vista".
  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.isIntersecting ? covered.add(e.target) : covered.delete(e.target);
      cta.classList.toggle("is-hidden", covered.size > 0);
    },
    { rootMargin: "-90px 0px 0px 0px" },
  );
  document.querySelectorAll(".hero, #cotizar").forEach((el) => observer.observe(el));
}
