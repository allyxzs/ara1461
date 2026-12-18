import { BANDS } from "./core.ts";
export function graficoSvg(): string {
  const bars = BANDS.map((b, i) => {
    const h = 30 + Math.log10(b.rangeNm[1]) * 52;
    const x = 45 + i * 94;
    return `<rect x="${x}" y="${(300 - h).toFixed(1)}" width="60" height="${h.toFixed(1)}" rx="10" fill="#2dd4bf"/><text x="${x + 30}" y="326" text-anchor="middle" fill="#cbd5e1" font-size="13">${b.name}</text><text x="${x + 30}" y="${(288 - h).toFixed(1)}" text-anchor="middle" fill="#eef4ff" font-size="12">${b.rangeNm[0]}-${b.rangeNm[1]}nm</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 360"><rect width="720" height="360" fill="#070b12"/><text x="36" y="48" fill="#eef4ff" font-family="sans-serif" font-size="24" font-weight="700">ARA 1461 — Earth from Orbit (demo)</text><text x="36" y="76" fill="#94a3b8" font-family="sans-serif" font-size="14">Band stack · bar height = log10 wavelength (nm)</text>${bars}</svg>\n`;
}
