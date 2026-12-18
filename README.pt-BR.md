<p align="center"><img src="assets/demo.gif" alt="ARA 1461 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1461 logo" width="120"></p>

# ARA 1461 — Earth from Orbit

**O que cada comprimento de onda enxerga — bandas, índices e aplicações, explorados localmente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1461/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1461 cataloga as principais bandas de sensoriamento remoto (do azul ao termal), o que cada uma revela e quais aplicações a usam, recomenda combinações de bandas por objetivo (vegetação, água, urbano, cicatrizes de queimada) e calcula NDVI/NDWI a partir das reflectâncias que você fornece.

- Interface em camadas de bandas com leitura de NDVI ao vivo
- Recomendações objetivo → combinação de bandas com justificativa
- Gráfico SVG de bandas gerado pelo próprio código
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline

## Interface

![ARA 1461](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1461 demo
./bin/ara1461 analyze exemplo/bands.json
./bin/ara1461 grafico assets/grafico.svg
./bin/ara1461 serve   # http://127.0.0.1:14610
make check
```

## Demo determinística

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

## Entrada de exemplo

[`exemplo/bands.json`](exemplo/bands.json) — Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1461","porta":14610}` |
| GET | `/api/demo` | demo determinística |
| POST | `/api/analyze` | análise principal: `{"red":0.08,"nir":0.45,"green":0.12}` |

## Testes

```bash
make test
make check   # testes + diff do gráfico byte a byte + demo + exemplo
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Explorador educacional com reflectâncias fictícias de demonstração. Análise real exige imagens calibradas e corrigidas atmosfericamente de provedores oficiais (Copernicus, USGS, INPE); limiares de índices variam por bioma e estação.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
