# ARA 2085 — Planificador de Futuros de Remoción de Carbono

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Columnas de sumidero de carbono: escala, costo y permanencia de los métodos de remoción, ponderados con honestidad en una cartera.

## Qué hace

Planifica una cartera de remoción de carbono (captura directa del aire, BECCS, biocarbón, forestación, meteorización mejorada, carbono en el suelo) ponderando capacidad, costo por tonelada, permanencia (10.000 años cuenta completo, 100 años la mitad, 20 años cerca de un tercio), tierra, energía y madurez. Reporta capacidad vs Mt/año efectivas ponderadas por permanencia frente a una regla de 1 Gt/año, costo medio, factura anual, totales de tierra y energía, y señales por método (permanencia corta, hambriento de tierra/energía, inmaduro, almacenamiento duradero).

Panel oscuro premium de columnas de sumidero de carbono (neón verde/verde azulado): la altura de las columnas es la nota de los métodos, y las tarjetas muestran Mt/año efectivas vs capacidad y costo medio.

## Demo (salida real, datos ficticios fijos, 2026-12-18)

```text
ARA 2085 — Carbon Removal Futures Planner (demo, 2026-12-18)
- Enhanced rock weathering          85.0 strong     weathering · 100 Mt/yr · $150/t · permanence 10000 y · maturity 5/9 -> durable_storage, immature, scale_pilot
- BECCS biomass plants              83.1 strong     beccs · 200 Mt/yr · $120/t · permanence 1000 y · maturity 8/9 -> durable_storage
- Biochar in soils                  83.0 strong     biochar · 150 Mt/yr · $90/t · permanence 500 y · maturity 8/9 -> 
- Direct air capture + storage      79.4 strong     dac · 50 Mt/yr · $600/t · permanence 10000 y · maturity 7/9 -> durable_storage, high_cost, energy_hungry, secure_clean_energy
- Afforestation at scale            72.1 strong     afforestation · 300 Mt/yr · $40/t · permanence 60 y · maturity 9/9 -> short_permanence, verify_permanence, land_hungry, watch_land_rights
- Soil carbon farming               65.6 promising  soil · 180 Mt/yr · $30/t · permanence 20 y · maturity 7/9 -> short_permanence, verify_permanence, land_hungry, watch_land_rights
6 methods · capacity 980 Mt/yr · effective 593.1 Mt/yr · weighted $101.9/t · $99.9B/yr · land 1215500 km2 · energy 231.6 TWh/yr
```

![Captura](assets/print.png)

## Gráfico (generado por el propio código)

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

Cero dependencias, solo biblioteca estándar. El servidor escucha **solo en 127.0.0.1**: nada sale de tu máquina, sin CDN, sin telemetría. (TypeScript)

```sh
./bin/ara2085 demo
./bin/ara2085 plan exemplo/methods.json
./bin/ara2085 grafico assets/grafico.svg
./bin/ara2085 serve        # http://127.0.0.1:20850
./bin/ara2085 --version
./bin/ara2085 demo --lang es
make check
```

The web UI is fully trilingual (EN default, PT, ES) with a visible selector and the preference saved in `localStorage`.

## API (solo local)

- `GET /api/health` → `{"ok":true,"agente":"ara2085","porta":20850}`
- `GET /api/demo` → demo summary JSON
- `POST /api/plan` with `{"methods":[...]}` (see `exemplo/methods.json`) → summary JSON

## Pruebas

`make check` ejecuta la suite completa (incluidas comprobaciones trilingües de UI/READMEs), regenera el gráfico y verifica el diff byte a byte, y ejecuta la demo y el comando principal en el ejemplo.

## Privacidad

Local-first: tus entradas se procesan en esta máquina y nunca se envían a ninguna parte. Sin cuentas, sin rastreo.

## Límites honestos

Límites honestos: planificador educativo de cartera con cifras redondeadas e ilustrativas, no es recomendación de inversión ni de política climática. Costos, permanencia y tierra reales varían mucho por sitio y regla contable; la remoción complementa, nunca sustituye, recortes profundos de emisiones. Consulta el IPCC y registros independientes antes de comprometerte.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
