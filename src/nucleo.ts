
// ARA 2085 Carbon Removal Futures Planner — core portfolio math.
// Educational planner with rounded, illustrative figures.
export interface Method {
  name: string; method: string; capacity_mt: number; cost_usd_t: number;
  permanence_years: number; land_km2_per_mt: number; energy_mwh_t: number; maturity: number;
}
export interface Item {
  name: string; score: number; grade: string; detail: string; flags: string[];
  effective_mt: number; permanence_factor: number;
}
export interface Summary {
  items: Item[]; capacity_mt: number; effective_mt: number; weighted_cost: number;
  annual_cost_busd: number; land_km2: number; energy_twh: number; count: number;
  hero_value: number; hero_display: string; hero_detail: string;
}
const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
const r1 = (v: number): number => Math.round(v * 10) / 10;

// Permanence factor: 10,000 y -> 1, 1,000 y -> 0.75, 100 y -> 0.5, 10 y -> 0.25.
export function permanenceFactor(years: number): number {
  if (!(years > 0)) throw new Error("permanence_years must be positive");
  return clamp(Math.log10(years) / 4, 0, 1);
}
export function gradeOf(score: number): string {
  return score >= 70 ? "strong" : score >= 50 ? "promising" : score >= 35 ? "mixed" : "weak";
}
export function scoreMethod(m: Method): Item {
  if (!m.name || m.capacity_mt < 0 || m.cost_usd_t < 0 || m.land_km2_per_mt < 0 ||
      m.energy_mwh_t < 0 || m.maturity < 1 || m.maturity > 9) {
    throw new Error(`invalid method ${m.name}`);
  }
  const pf = permanenceFactor(m.permanence_years);
  const score = clamp(
    35 * pf + (m.maturity / 9) * 25 +
    clamp(25 * (1 - m.cost_usd_t / 1000), 0, 25) +
    clamp(15 * (1 - m.land_km2_per_mt / 5000), 0, 15), 0, 97);
  const flags: string[] = [];
  if (m.permanence_years < 100) flags.push("short_permanence", "verify_permanence");
  if (m.permanence_years >= 1000) flags.push("durable_storage");
  if (m.cost_usd_t > 300) flags.push("high_cost");
  if (m.land_km2_per_mt > 1000) flags.push("land_hungry", "watch_land_rights");
  if (m.energy_mwh_t > 1) flags.push("energy_hungry", "secure_clean_energy");
  if (m.maturity < 6) flags.push("immature", "scale_pilot");
  return {
    name: m.name, score: r1(score), grade: gradeOf(score),
    detail: `${m.method} · ${m.capacity_mt} Mt/yr · $${m.cost_usd_t}/t · permanence ${m.permanence_years} y · maturity ${m.maturity}/9`,
    flags, effective_mt: r1(m.capacity_mt * pf), permanence_factor: Math.round(pf * 1000) / 1000,
  };
}
export function assess(methods: Method[]): Summary {
  if (!Array.isArray(methods) || methods.length === 0) throw new Error("no methods");
  const items = methods.map(scoreMethod).sort((x, y) => y.score - x.score);
  const capacity = methods.reduce((s, m) => s + m.capacity_mt, 0);
  const effective = items.reduce((s, i) => s + i.effective_mt, 0);
  const weighted = capacity > 0
    ? methods.reduce((s, m) => s + m.capacity_mt * m.cost_usd_t, 0) / capacity : 0;
  return {
    items, capacity_mt: r1(capacity), effective_mt: r1(effective),
    weighted_cost: r1(weighted),
    annual_cost_busd: r1(methods.reduce((s, m) => s + m.capacity_mt * m.cost_usd_t, 0) / 1000),
    land_km2: Math.round(methods.reduce((s, m) => s + m.capacity_mt * m.land_km2_per_mt, 0)),
    energy_twh: r1(methods.reduce((s, m) => s + m.capacity_mt * m.energy_mwh_t, 0)),
    count: items.length,
    hero_value: Math.min(100, effective / 10),
    hero_display: `${r1(effective)} Mt/yr`,
    hero_detail: "permanence-weighted removal vs a 1 Gt/yr yardstick — short-lived storage counts for less",
  };
}
export const DEMO_METHODS: Method[] = [
  { name: "Direct air capture + storage", method: "dac", capacity_mt: 50, cost_usd_t: 600, permanence_years: 10000, land_km2_per_mt: 10, energy_mwh_t: 2.0, maturity: 7 },
  { name: "BECCS biomass plants", method: "beccs", capacity_mt: 200, cost_usd_t: 120, permanence_years: 1000, land_km2_per_mt: 800, energy_mwh_t: 0.3, maturity: 8 },
  { name: "Biochar in soils", method: "biochar", capacity_mt: 150, cost_usd_t: 90, permanence_years: 500, land_km2_per_mt: 200, energy_mwh_t: 0.1, maturity: 8 },
  { name: "Afforestation at scale", method: "afforestation", capacity_mt: 300, cost_usd_t: 40, permanence_years: 60, land_km2_per_mt: 2500, energy_mwh_t: 0.01, maturity: 9 },
  { name: "Enhanced rock weathering", method: "weathering", capacity_mt: 100, cost_usd_t: 150, permanence_years: 10000, land_km2_per_mt: 50, energy_mwh_t: 0.5, maturity: 5 },
  { name: "Soil carbon farming", method: "soil", capacity_mt: 180, cost_usd_t: 30, permanence_years: 20, land_km2_per_mt: 1500, energy_mwh_t: 0.02, maturity: 7 },
];
