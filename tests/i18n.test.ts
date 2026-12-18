
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGE } from "../src/pagina.ts";

test("page has three dictionaries with equal keys", () => {
  const m = PAGE.match(/const I18N=(\{.*?\});\nconst CARDS/s);
  assert.ok(m, "I18N not found");
  const dict = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(dict.pt).sort(), Object.keys(dict.en).sort());
  assert.deepEqual(Object.keys(dict.es).sort(), Object.keys(dict.en).sort());
  assert.ok(PAGE.includes("localStorage") && PAGE.includes('data-lang="es"'));
});
test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const t = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    assert.ok(t.includes("README.pt-BR.md") && t.includes("README.es.md"), f);
  }
});
