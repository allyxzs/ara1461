import { createServer } from "node:http";
import { demo, indices, recommend } from "./core.ts";
import { PAGINA } from "./pagina.ts";
export const PORTA = 14610;
function send(res: any, code: number, body: string, type = "application/json"): void {
  res.writeHead(code, { "Content-Type": type, "Content-Length": Buffer.byteLength(body) });
  res.end(body);
}
export function criarServidor() {
  return createServer((req: any, res: any) => {
    const url = req.url ?? "/";
    if (req.method === "GET" && url === "/") return send(res, 200, PAGINA, "text/html; charset=utf-8");
    if (req.method === "GET" && url === "/api/health") return send(res, 200, JSON.stringify({ ok: true, agente: "ara1461", porta: PORTA }));
    if (req.method === "GET" && url === "/api/demo") return send(res, 200, JSON.stringify(demo()));
    if (req.method === "POST" && url === "/api/analyze") {
      let data = "";
      req.on("data", (c: any) => { data += c; });
      req.on("end", () => {
        try {
          const body = JSON.parse(data || "{}");
          const r = "red" in body ? body : { red: body.a, nir: body.b, green: body.c, swir: body.swir };
          const out: any = { ...indices(r) };
          if (body.goal) out.recommendation = recommend(body.goal);
          send(res, 200, JSON.stringify(out));
        } catch (e: any) { send(res, 400, JSON.stringify({ error: String(e.message ?? e) })); }
      });
      return;
    }
    send(res, 404, JSON.stringify({ error: "not found" }));
  });
}
export function serve(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => console.log(`ARA 1461 Earth from Orbit at http://127.0.0.1:${PORTA}`));
}
