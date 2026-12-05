export const SITE = {
  name: "Clima Space",
  url: "https://climaspace.cl/", // también en public/robots.txt y public/sitemap.xml
  tagline: "Instalación y mantención de aire acondicionado",
  whatsappE164: "56998942929", // wa.me usa el número sin +
  whatsappDisplay: "+56 9 9894 2929",
  instagramUrl: "https://www.instagram.com/clima_space/",
  instagramHandle: "@clima_space",
  defaultWaText: "Hola, quiero cotizar un servicio de aire acondicionado",
  warrantyYears: 1, // por confirmar con el cliente
  credit: "Sitio por FranciscoSolis E.I.R.L.",
} as const;

export const waLink = (text: string = SITE.defaultWaText) =>
  `https://wa.me/${SITE.whatsappE164}?text=${encodeURIComponent(text)}`;
