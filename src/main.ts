import { readFileSync } from "node:fs";
import { BANDS, demo, indices, recommend } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args: string[] = [];
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === "--lang") { i++; continue; }
  args.push(process.argv[i]);
}
const cmd = args[0] ?? "--help";
if (cmd === "--version") console.log("ara1461 1.0.0");
else if (cmd === "demo") {
  const d = demo();
  console.log("ARA 1461 — Earth from Orbit (demo, 2026-12-18, fictional)");
  for (const b of BANDS) console.log(`- ${b.name.padEnd(9)} ${b.rangeNm[0]}-${b.rangeNm[1]} nm · ${b.sees}`);
  console.log(`sample NDVI ${d.indices.ndvi} · NDWI ${d.indices.ndwi} · ${d.indices.reading}`);
  console.log(`${d.metrics[0]} bands · ${d.metrics[1]} applications`);
} else if (cmd === "analyze") {
  const data = JSON.parse(readFileSync(args[1], "utf8"));
  const out: any = { ...indices(data) };
  if (data.goal) out.recommendation = recommend(data.goal);
  console.log(JSON.stringify(out, null, 2));
} else if (cmd === "grafico") process.stdout.write(graficoSvg());
else if (cmd === "serve") serve();
else console.log("Usage: ara1461 demo|analyze <bands.json>|grafico|serve|--version [--lang en|pt|es]");
