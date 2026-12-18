
import { test } from "node:test";
import assert from "node:assert/strict";
import { makeServer } from "../src/servidor.ts";

test("health, demo and plan endpoints", async () => {
  const srv = makeServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as { port: number }).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara2085", porta: 20850 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.equal(demo.count, 6);
    const plan = await (await fetch(`http://127.0.0.1:${port}/api/plan`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ methods: [{ name: "x", method: "biochar", capacity_mt: 10, cost_usd_t: 90, permanence_years: 500, land_km2_per_mt: 200, energy_mwh_t: 0.1, maturity: 8 }] }),
    })).json();
    assert.equal(plan.count, 1);
    const bad = await fetch(`http://127.0.0.1:${port}/api/plan`, { method: "POST", body: "{}" });
    assert.equal(bad.status, 400);
  } finally { srv.close(); }
});
