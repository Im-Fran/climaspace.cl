import { waLink } from "../config.ts";

export interface Quote {
  svc: string;
  nom: string;
  dir: string;
  btu: string;
  msg: string;
}

export function buildMessage(v: Quote) {
  let t = `Hola, quiero cotizar: ${v.svc}.`;
  if (v.nom.trim()) t += ` Soy ${v.nom.trim()}.`;
  if (v.dir.trim()) t += ` Dirección: ${v.dir.trim()}.`;
  if (v.btu.trim()) t += ` Equipo/espacio: ${v.btu.trim()}.`;
  if (v.msg.trim()) t += ` ${v.msg.trim()}`;
  return t;
}

export function initQuoteForm() {
  const form = document.querySelector<HTMLFormElement>("#f")!;
  const send = document.querySelector<HTMLAnchorElement>("#send")!;
  const service = form.querySelector<HTMLSelectElement>("#svc")!;

  const update = () => {
    const values = Object.fromEntries(new FormData(form)) as unknown as Quote;
    send.href = waLink(buildMessage(values));
  };

  form.addEventListener("input", update);
  form.addEventListener("change", update);
  document.querySelectorAll<HTMLAnchorElement>("[data-svc]").forEach((link) =>
    link.addEventListener("click", () => {
      service.value = link.dataset.svc!;
      update();
    }),
  );
  // El navegador puede restaurar los campos al volver atrás.
  window.addEventListener("pageshow", update);
  update();
}
