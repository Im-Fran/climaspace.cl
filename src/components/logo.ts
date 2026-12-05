const columns = [4, 3, 2, 1];

/** Escalera de cuadrados: 10×10, paso 11,5, alineadas por abajo. */
const stairs = columns
  .flatMap((height, col) =>
    Array.from({ length: height }, (_, i) =>
      `<rect style="--i:${col * 4 + i}" x="${64 + col * 11.5}" y="${35.5 - i * 11.5}" width="10" height="10"/>`,
    ),
  )
  .join("");

const word = (text: string, y: number) =>
  `<text x="0" y="${y}" fill="#fff" font-family="Barlow Condensed, Impact, sans-serif" font-weight="700" font-size="22" letter-spacing=".5">${text}</text>`;

/** Solo sobre fondo negro o --night. */
export const logoSvg = () =>
  `<svg class="logo" viewBox="0 0 112 48" role="img" aria-label="Clima Space">${word("CLIMA", 21)}${word("SPACE", 44)}<g fill="#05c1ca">${stairs}</g></svg>`;
