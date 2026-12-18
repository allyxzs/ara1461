import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("api health, demo and analyze", async () => {
  const srv = criarServidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as any).port;
  try {
    const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara1461", porta: 14610 });
    const demo = await (await fetch(`http://127.0.0.1:${port}/api/demo`)).json();
    assert.equal(demo.metrics[0], 7);
    const out = await (await fetch(`http://127.0.0.1:${port}/api/analyze`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ red: 0.08, nir: 0.45, green: 0.12, goal: "vegetation" }),
    })).json();
    assert.equal(out.ndvi, 0.698);
    assert.equal(out.recommendation.goal, "vegetation");
  } finally { srv.close(); }
});
