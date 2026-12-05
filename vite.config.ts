import { defineConfig } from "vite";
import { SITE, waLink } from "./src/config.ts";
import { logoSvg } from "./src/components/logo.ts";

// Los datos de contacto se insertan en el HTML al compilar: funcionan sin JS y salen solo de config.ts.
const vars: Record<string, string> = {
  name: SITE.name,
  url: SITE.url,
  waDefault: waLink(),
  waPlain: `https://wa.me/${SITE.whatsappE164}`,
  whatsappDisplay: SITE.whatsappDisplay,
  instagramUrl: SITE.instagramUrl,
  instagramHandle: SITE.instagramHandle,
  warranty: `${SITE.warrantyYears} ${SITE.warrantyYears === 1 ? "año" : "años"}`,
  credit: SITE.credit,
  logo: logoSvg(),
  jsonLd: JSON.stringify({
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: SITE.name,
    description: SITE.tagline,
    url: SITE.url,
    image: `${SITE.url}og-image.png`,
    telephone: `+${SITE.whatsappE164}`,
    sameAs: [SITE.instagramUrl],
  }),
};

export default defineConfig({
  plugins: [
    {
      name: "site-vars",
      transformIndexHtml: (html) =>
        html.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
          const value = vars[key];
          if (value === undefined) throw new Error(`Variable desconocida en index.html: ${key}`);
          return value;
        }),
    },
  ],
});
