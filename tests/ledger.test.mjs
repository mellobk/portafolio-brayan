import test from "node:test";
import assert from "node:assert/strict";
import { charge, balance } from "../flowpay/ledger.ts";
test("Respuesta perdida y múltiples reintentos", () => {
  let rows = charge([], 125, "lost");
  for (let i = 0; i < 4; i++) rows = charge(rows, 125, "ok", 1);
  assert.equal(rows.length, 1);
  assert.equal(balance(rows), 4875);
  assert.equal(rows[0].attempts, 5);
});
test("Fallo previo al cargo", () => {
  const rows = charge([], 100, "fail");
  assert.equal(balance(rows), 5000);
  assert.equal(balance(charge(rows, 100, "ok", 1)), 4900);
});
test("Rechaza exceso e importes no válidos", () => {
  assert.equal(balance(charge([], 6000, "ok")), 5000);
  assert.throws(() => charge([], 0, "ok"));
});
test("Cambio de monto para la misma clave", () =>
  assert.throws(() => charge(charge([], 2, "ok"), 3, "ok", 1)));
