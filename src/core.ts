// ARA 1461 Earth from Orbit — remote-sensing bands, indices, applications.
export interface Band { name: string; rangeNm: [number, number]; sees: string; applications: string[]; }
export const BANDS: Band[] = [
  { name: "blue", rangeNm: [450, 510], sees: "water penetration, aerosols, bathymetry", applications: ["water", "coastal"] },
  { name: "green", rangeNm: [530, 590], sees: "vegetation peak reflectance, water turbidity", applications: ["vegetation", "water"] },
  { name: "red", rangeNm: [640, 670], sees: "chlorophyll absorption", applications: ["vegetation", "urban"] },
  { name: "red-edge", rangeNm: [700, 740], sees: "canopy stress before it is visible", applications: ["vegetation", "agriculture"] },
  { name: "nir", rangeNm: [780, 900], sees: "leaf cell structure, biomass, shorelines", applications: ["vegetation", "water", "burn"] },
  { name: "swir", rangeNm: [1550, 1750], sees: "leaf/soil moisture, burn scars, geology", applications: ["burn", "urban", "geology"] },
  { name: "thermal", rangeNm: [10400, 12500], sees: "surface temperature, heat islands, fires", applications: ["urban", "fire"] },
];
export const GOALS: Record<string, { bands: string[]; index: string; why: string }> = {
  vegetation: { bands: ["red", "nir"], index: "NDVI = (NIR-Red)/(NIR+Red)", why: "healthy leaves absorb red and reflect NIR" },
  water: { bands: ["green", "nir"], index: "NDWI = (Green-NIR)/(Green+NIR)", why: "water reflects green and absorbs NIR" },
  urban: { bands: ["swir", "nir"], index: "NDBI = (SWIR-NIR)/(SWIR+NIR)", why: "built-up surfaces reflect SWIR more than NIR" },
  burn: { bands: ["nir", "swir"], index: "NBR = (NIR-SWIR)/(NIR+SWIR)", why: "burned areas drop in NIR and rise in SWIR" },
};
function check(name: string, v: number): void {
  if (typeof v !== "number" || Number.isNaN(v) || v < 0 || v > 1) throw new Error(name + " reflectance must be within 0..1");
}
export interface Reflectances { red: number; nir: number; green: number; swir?: number; }
export function indices(r: Reflectances) {
  check("red", r.red); check("nir", r.nir); check("green", r.green);
  const swir = r.swir ?? 0.2; check("swir", swir);
  const ratio = (x: number, y: number) => Math.round(((x - y) / Math.max(1e-9, x + y)) * 1000) / 1000;
  const ndvi = ratio(r.nir, r.red);
  return {
    ndvi, ndwi: ratio(r.green, r.nir), ndbi: ratio(swir, r.nir), nbr: ratio(r.nir, swir),
    reading: ndvi > 0.5 ? "dense healthy vegetation likely" : ndvi > 0.2 ? "sparse vegetation or mixed pixel" : "bare soil, water or built-up likely",
  };
}
export function recommend(goal: string) {
  const g = GOALS[goal];
  if (!g) throw new Error("unknown goal: " + goal + " (use vegetation|water|urban|burn)");
  return { goal, ...g };
}
export function demo() {
  const sample = { red: 0.08, nir: 0.45, green: 0.12, swir: 0.18 };
  const idx = indices(sample);
  const apps = new Set(BANDS.flatMap((b) => b.applications));
  return {
    reference_date: "2026-12-18", fictional: true, bands: BANDS, goals: GOALS,
    sample, indices: idx,
    metrics: [BANDS.length, apps.size, Math.round(idx.ndvi * 100)],
    items: BANDS.map((b) => ({ label: b.name, value: Math.round(Math.log10(b.rangeNm[1])) * 10 + b.applications.length })),
  };
}
