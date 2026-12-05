# Cómo contribuir

## Reglas base

- Vite + TypeScript sin framework; **sin dependencias en runtime**.
- Texto visible en español de Chile, con tuteo.
- Nada inventado: sin precios, comunas, horarios, reseñas ni fotos de relleno.
- Los datos de contacto salen solo de `src/config.ts`.

## Preparar el entorno

```bash
npm install
npm run dev
```

## Estructura

- `index.html`: contenido; los `{{variables}}` se rellenan en `vite.config.ts`.
- `src/components/`: logo y formulario de cotización.
- `src/styles/`: tokens, base, componentes y secciones.
- `docs/maqueta.html`: referencia visual.

## Ramas y commits

- Rama: `im-fran/<tipo>/<descripcion-kebab>`.
- Commits en [Conventional Commits](https://www.conventionalcommits.org/es/), en español y firmados.
- Todo cambio entra por pull request a `dev`, con merge commit.

## Antes de abrir el PR

```bash
npm test
npm run build
```
