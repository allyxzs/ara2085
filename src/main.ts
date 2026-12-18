
import { readFileSync, writeFileSync } from "node:fs";
import { assess, DEMO_METHODS, type Summary } from "./nucleo.ts";
import { chartSvg } from "./grafico.ts";
import { makeServer } from "./servidor.ts";

function show(s: Summary, lang: string): void {
  const title = lang === "pt"
    ? "ARA 2085 — Planejador de Futuros de Remoção de Carbono (demo, 2026-12-18)"
    : lang === "es"
      ? "ARA 2085 — Planificador de Futuros de Remoción de Carbono (demo, 2026-12-18)"
      : "ARA 2085 — Carbon Removal Futures Planner (demo, 2026-12-18)";
  console.log(title);
  for (const it of s.items) {
    console.log(`- ${it.name.padEnd(32)} ${it.score.toFixed(1).padStart(5)} ${it.grade.padEnd(10)} ${it.detail} -> ${it.flags.join(", ")}`);
  }
  console.log(`${s.count} methods · capacity ${s.capacity_mt} Mt/yr · effective ${s.effective_mt} Mt/yr · weighted $${s.weighted_cost}/t · $${s.annual_cost_busd}B/yr · land ${s.land_km2} km2 · energy ${s.energy_twh} TWh/yr`);
}
const args = process.argv.slice(2);
const li = args.indexOf("--lang");
const lang = li >= 0 ? args[li + 1] : "en";
const cmd = args[0] || "demo";
if (cmd === "--version" || cmd === "version") console.log("ara2085 1.0.0");
else if (cmd === "demo") show(assess(DEMO_METHODS), lang);
else if (cmd === "plan") {
  if (!args[1]) { console.error("usage: ara2085 plan exemplo/methods.json"); process.exit(2); }
  show(assess(JSON.parse(readFileSync(args[1], "utf8")).methods), lang);
} else if (cmd === "grafico") {
  if (args[1]) { writeFileSync(args[1], chartSvg()); console.log(`wrote ${args[1]}`); }
  else process.stdout.write(chartSvg());
} else if (cmd === "serve") {
  makeServer().listen(20850, "127.0.0.1", () =>
    console.log("ARA 2085 Carbon Removal Futures Planner at http://127.0.0.1:20850"));
} else {
  console.error("commands: demo | plan <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
  process.exit(2);
}
