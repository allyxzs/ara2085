# ARA 2085 — Planejador de Futuros de Remoção de Carbono

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Colunas de sumidouro de carbono: escala, custo e permanência dos métodos de remoção, pesados com honestidade num portfólio.

## O que faz

Planeja um portfólio de remoção de carbono (captura direta do ar, BECCS, biochar, florestamento, intemperismo aprimorado, carbono no solo) pesando capacidade, custo por tonelada, permanência (10.000 anos conta inteiro, 100 anos metade, 20 anos cerca de um terço), terra, energia e maturidade. Reporta capacidade vs Mt/ano efetivas ponderadas por permanência contra uma régua de 1 Gt/ano, custo médio, conta anual, totais de terra e energia, e sinais por método (permanência curta, faminto por terra/energia, imaturo, armazenamento durável).

Dashboard escuro premium de colunas de sumidouro de carbono (neon verde/verde-azulado): a altura das colunas é a nota dos métodos, e os cartões mostram Mt/ano efetivas vs capacidade e custo médio.

## Demo (saída real, dados fictícios fixos, 2026-12-18)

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

![Print](assets/print.png)

## Gráfico (gerado pelo próprio código)

![grafico](assets/grafico.svg)

## Como rodar

Zero dependências, só biblioteca padrão. O servidor escuta **só em 127.0.0.1** — nada sai da sua máquina, sem CDN, sem telemetria. (TypeScript)

```sh
./bin/ara2085 demo
./bin/ara2085 plan exemplo/methods.json
./bin/ara2085 grafico assets/grafico.svg
./bin/ara2085 serve        # http://127.0.0.1:20850
./bin/ara2085 --version
./bin/ara2085 demo --lang pt
make check
```

The web UI is fully trilingual (EN default, PT, ES) with a visible selector and the preference saved in `localStorage`.

## API (só local)

- `GET /api/health` → `{"ok":true,"agente":"ara2085","porta":20850}`
- `GET /api/demo` → demo summary JSON
- `POST /api/plan` with `{"methods":[...]}` (see `exemplo/methods.json`) → summary JSON

## Testes

`make check` roda a suíte completa (incluindo checagens trilíngues de UI/READMEs), regenera o gráfico e confere o diff byte a byte, e roda a demo e o comando principal no exemplo.

## Privacidade

Local-first: suas entradas são processadas nesta máquina e nunca enviadas a lugar nenhum. Sem contas, sem rastreamento.

## Limites honestos

Limites honestos: planejador educacional de portfólio com números arredondados e ilustrativos, não é recomendação de investimento nem de política climática. Custos, permanência e terra reais variam muito por local e regra contábil; remoção complementa, nunca substitui, cortes profundos de emissões. Confira o IPCC e registros independentes antes de se comprometer.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
