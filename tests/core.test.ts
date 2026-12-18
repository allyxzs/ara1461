import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BANDS, demo, indices, recommend } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";
import { PAGINA } from "../src/pagina.ts";

test("indices from reflectances", () => {
  const i = indices({ red: 0.08, nir: 0.45, green: 0.12, swir: 0.18 });
  assert.equal(i.ndvi, 0.698);
  assert.equal(i.ndwi, -0.579);
  assert.match(i.reading, /dense/);
  assert.throws(() => indices({ red: 2, nir: 0.4, green: 0.1 }), /0\.\.1/);
});
test("bands and recommendations", () => {
  assert.equal(BANDS.length, 7);
  assert.deepEqual(recommend("water").bands, ["green", "nir"]);
  assert.throws(() => recommend("nope"), /unknown goal/);
  assert.equal(demo().fictional, true);
  assert.equal(graficoSvg(), graficoSvg());
  assert.match(graficoSvg(), /thermal/);
});
test("i18n three languages, same keys", () => {
  const m = PAGINA.match(/const I18N=(\{.*?\});let lang/s);
  assert.ok(m);
  const i18n = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(i18n).sort(), ["en", "es", "pt"]);
  const base = Object.keys(i18n.en).sort();
  for (const lang of ["pt", "es"]) assert.deepEqual(Object.keys(i18n[lang]).sort(), base);
  for (const lang of ["en", "pt", "es"]) assert.ok(PAGINA.includes(`data-lang="${lang}"`));
  assert.ok(PAGINA.includes("localStorage"));
});
test("readmes link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    for (const other of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) assert.ok(txt.includes(other), f + " missing " + other);
  }
});
