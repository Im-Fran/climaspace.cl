<div align="center">

# ❄️ Clima Space

**Landing de instalación y mantención de aire acondicionado en Chile, con cotización por WhatsApp.**

[climaspace.cl](https://climaspace.cl/)

</div>

---

## 📖 Descripción

Sitio de una sola página para Clima Space. Presenta los servicios (instalación, mantención, relleno de refrigerante y asesoría) y lleva a quien visita a cotizar por WhatsApp, con Instagram como canal secundario.

Es un sitio estático hecho con Vite y TypeScript, sin framework, sin backend y sin dependencias en runtime.

## ✨ Características

- **Cotización por WhatsApp:** el formulario arma el mensaje y abre `wa.me`. No envía ni guarda datos en un servidor.
- **Servicio preseleccionado:** cada tarjeta de servicio deja elegida su opción en el formulario.
- **Datos de contacto centralizados:** salen de `src/config.ts` y se insertan en el HTML al compilar, por lo que los enlaces funcionan sin JavaScript.
- **SEO:** metadatos Open Graph, URL canónica, JSON-LD `HVACBusiness`, `sitemap.xml` y `robots.txt`.
- **Accesibilidad:** FAQ con `<details>`, etiquetas visibles en el formulario y respeto por `prefers-reduced-motion`.

## 🛠 Stack

| Capa | Tecnología |
|------|------------|
| Frontend | HTML, CSS y TypeScript |
| Build | Vite |
| Pruebas | `node:test` |
| Tipografías | Barlow Condensed e Inter (Google Fonts) |

## 📋 Requisitos

- **Node.js** 22.18 o superior (las pruebas ejecutan TypeScript directamente)
- **npm**
- **Git**

## 🚀 Primeros pasos

```bash
git clone https://github.com/Im-Fran/climaspace.cl.git
cd climaspace.cl
npm install
npm run dev
```

El servidor de desarrollo queda en <http://localhost:5173>. No se necesitan variables de entorno.

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | Servidor de desarrollo |
| `npm test` | Prueba el mensaje de WhatsApp |
| `npm run build` | Revisa tipos y genera `dist/` |
| `npm run preview` | Sirve `dist/` en <http://localhost:4173> |

## 🗂 Estructura

```
index.html            contenido; las {{variables}} se rellenan al compilar
vite.config.ts        inserta los datos del sitio en el HTML
src/config.ts         datos del negocio
src/components/       logo y formulario de cotización
src/styles/           tokens, base, componentes y secciones
public/               favicon, imagen social, robots.txt y sitemap.xml
docs/maqueta.html     referencia visual aprobada
```

## ⚙️ Configuración

Edita `src/config.ts` para cambiar el teléfono, Instagram, el mensaje por defecto, los años de garantía o el crédito del pie.

Si cambia el dominio, actualiza además `public/robots.txt` y `public/sitemap.xml`.

## 🌐 Despliegue

`npm run build` genera un sitio estático en `dist/` que sirve cualquier hosting estático. El sitio asume que se publica en la raíz de `https://climaspace.cl/`.

Se despliega en **Cloudflare Workers** como assets estáticos, según `wrangler.jsonc`. Workers Builds está conectado al repositorio y ejecuta `npm run build` antes de publicar.

## 🤝 Contribuir

Revisa la [guía de contribución](.github/CONTRIBUTING.md) y el [código de conducta](.github/CODE_OF_CONDUCT.md). Los cambios entran por pull request a `dev`.

## 🔒 Seguridad

Antes de reportar una vulnerabilidad, lee la [política de seguridad](.github/SECURITY.md).

## 📄 Licencia

Este repositorio no tiene una licencia publicada.

---

<div align="center">
Hecho con ☕ por <a href="https://franciscosolis.cl">Fran</a>
</div>
