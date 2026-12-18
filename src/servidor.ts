
import { createServer } from "node:http";
import { assess, DEMO_METHODS } from "./nucleo.ts";
import { PAGE } from "./pagina.ts";

export function makeServer() {
  return createServer((req, res) => {
    const url = req.url || "/";
    const json = (code: number, v: unknown) => {
      res.writeHead(code, { "Content-Type": "application/json" });
      res.end(JSON.stringify(v));
    };
    if (url === "/api/health") return json(200, { ok: true, agente: "ara2085", porta: 20850 });
    if (url === "/api/demo") return json(200, assess(DEMO_METHODS));
    if (url === "/api/plan") {
      if (req.method !== "POST") return json(405, { error: "POST only" });
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try { json(200, assess(JSON.parse(body).methods)); }
        catch (e) { json(400, { error: String(e instanceof Error ? e.message : e) }); }
      });
      return;
    }
    if (url === "/" || url === "/index.html") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(PAGE);
    }
    return json(404, { error: "not found" });
  });
}
