<p align="center"><img src="assets/demo.gif" alt="ARA 1461 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1461 logo" width="120"></p>

# ARA 1461 — Earth from Orbit

**Qué ve cada longitud de onda — bandas, índices y aplicaciones, explorados localmente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1461/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1461 cataloga las principales bandas de teledetección (del azul al térmico), qué revela cada una y qué aplicaciones la usan, recomienda combinaciones de bandas por objetivo (vegetación, agua, urbano, cicatrices de incendio) y calcula NDVI/NDWI desde las reflectancias que aportas.

- Interfaz en capas de bandas con lectura de NDVI en vivo
- Recomendaciones objetivo → combinación de bandas con justificación
- Gráfico SVG de bandas generado por el propio código
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión

## Interfaz

![ARA 1461](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1461 demo
./bin/ara1461 analyze exemplo/bands.json
./bin/ara1461 grafico assets/grafico.svg
./bin/ara1461 serve   # http://127.0.0.1:14610
make check
```

## Demo determinista

```text
ARA 1461 — Earth from Orbit (demo, 2026-12-18, fictional)
- blue      450-510 nm · water penetration, aerosols, bathymetry
- green     530-590 nm · vegetation peak reflectance, water turbidity
- red       640-670 nm · chlorophyll absorption
- red-edge  700-740 nm · canopy stress before it is visible
- nir       780-900 nm · leaf cell structure, biomass, shorelines
- swir      1550-1750 nm · leaf/soil moisture, burn scars, geology
- thermal   10400-12500 nm · surface temperature, heat islands, fires
sample NDVI 0.698 · NDWI -0.579 · dense healthy vegetation likely
7 bands · 8 applications
```

## Entrada de ejemplo

[`exemplo/bands.json`](exemplo/bands.json) — Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1461","porta":14610}` |
| GET | `/api/demo` | demo determinista |
| POST | `/api/analyze` | análisis principal: `{"red":0.08,"nir":0.45,"green":0.12}` |

## Pruebas

```bash
make test
make check   # pruebas + diff del gráfico byte a byte + demo + ejemplo
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Explorador educativo con reflectancias ficticias de demostración. El análisis real necesita imágenes calibradas y corregidas atmosféricamente de proveedores oficiales (Copernicus, USGS, INPE); los umbrales de índices varían según bioma y estación.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
