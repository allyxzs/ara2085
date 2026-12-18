
import { test } from "node:test";
import assert from "node:assert/strict";
import { assess, DEMO_METHODS, gradeOf, permanenceFactor, scoreMethod } from "../src/nucleo.ts";
import { chartSvg } from "../src/grafico.ts";

test("permanence factor anchors", () => {
  assert.equal(permanenceFactor(10000), 1);
  assert.equal(permanenceFactor(100), 0.5);
  assert.ok(Math.abs(permanenceFactor(20) - 0.325) < 0.01);
});
test("durable beats short-lived at same cost", () => {
  const base = { name: "x", method: "dac", capacity_mt: 10, cost_usd_t: 100, land_km2_per_mt: 10, energy_mwh_t: 0.1, maturity: 7 };
  assert.ok(scoreMethod({ ...base, permanence_years: 10000 }).score >
            scoreMethod({ ...base, permanence_years: 20 }).score);
});
test("flags for dac and soil", () => {
  const s = assess(DEMO_METHODS);
  const dac = s.items.find((i) => i.name.startsWith("Direct"))!;
  assert.ok(dac.flags.includes("durable_storage") && dac.flags.includes("energy_hungry"));
  const soil = s.items.find((i) => i.name.startsWith("Soil"))!;
  assert.ok(soil.flags.includes("short_permanence"));
});
test("demo portfolio totals", () => {
  const s = assess(DEMO_METHODS);
  assert.equal(s.count, 6);
  assert.equal(s.capacity_mt, 980);
  assert.ok(Math.abs(s.effective_mt - 593) < 1, String(s.effective_mt));
  assert.ok(Math.abs(s.weighted_cost - 101.9) < 0.2);
  assert.ok(s.effective_mt < s.capacity_mt);
});
test("grades", () => { assert.equal(gradeOf(80), "strong"); assert.equal(gradeOf(10), "weak"); });
test("invalid method throws", () => {
  assert.throws(() => scoreMethod({ name: "x", method: "dac", capacity_mt: -1, cost_usd_t: 1, permanence_years: 100, land_km2_per_mt: 1, energy_mwh_t: 0, maturity: 5 }));
  assert.throws(() => assess([]));
});
test("chart deterministic", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.ok(chartSvg().includes("#4ade80"));
});
