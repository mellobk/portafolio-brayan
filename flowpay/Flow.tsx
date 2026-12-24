import { useState } from "react";
import type { Translate } from "../shared/types";
import { balance, charge, type Mode, type Payment } from "./ledger";
export default function Flow({ t }: { t: Translate }) {
  const [rows, set] = useState<Payment[]>([]),
    [mode, select] = useState<Mode>("lost"),
    [amount, input] = useState("125");
  const labels = {
    lost: t("Respuesta perdida", "Lost response"),
    fail: t("Fallo antes del cobro", "Failure before charge"),
    ok: t("Pago normal", "Normal payment"),
  };
  const status = {
    ...labels,
    ok: t("Confirmado", "Confirmed"),
    declined: t("Saldo insuficiente", "Insufficient balance"),
  };
  return (
    <>
      <h3>FlowPay</h3>
      <p>
        {t(
          "Dólares ficticios. Reintenta un pago tras perder la respuesta y verifica que el saldo no cambie dos veces.",
          "Simulated USD. Retry a lost response and verify the balance changes just once.",
        )}
      </p>
      <div className="metrics">
        <div>
          {t("Saldo", "Balance")}
          <strong>${balance(rows)}</strong>
        </div>
        <div>
          {t("Cargos", "Charges")}
          <strong>
            {rows.filter((p) => ["ok", "lost"].includes(p.status)).length}
          </strong>
        </div>
        <div>
          {t("Intentos", "Attempts")}
          <strong>{rows.reduce((n, p) => p.attempts + n, 0)}</strong>
        </div>
      </div>
      <div className="columns">
        <form
          className="box"
          onSubmit={(e) => {
            e.preventDefault();
            set(charge(rows, +amount, mode));
          }}
        >
          <label>
            USD
            <input
              type="number"
              min="1"
              max="99999"
              required
              value={amount}
              onChange={(e) => input(e.target.value)}
            />
          </label>
          <label>
            {t("Escenario", "Scenario")}
            <select
              value={mode}
              onChange={(e) => select(e.target.value as Mode)}
            >
              {Object.entries(labels).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <button className="btn primary">
            {t("Nuevo pago", "New payment")}
          </button>
        </form>
        <div className="box history" aria-live="polite">
          <h4>{t("Movimientos", "Transactions")}</h4>
          {!rows.length &&
            t(
              "Aquí verás tu primer pago.",
              "Your first payment will appear here.",
            )}
          {rows.map((p) => (
            <div className="line" key={p.id}>
              <div>
                FP-{p.id} · ${p.amount}
                <small>
                  {status[p.status]} · {p.attempts} {t("intentos", "attempts")}
                </small>
              </div>
              {p.status !== "declined" && (
                <button
                  className="minor"
                  onClick={() => set(charge(rows, p.amount, mode, p.id))}
                >
                  {t("Reintentar", "Retry")} FP-{p.id}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
      <button
        className="minor"
        onClick={() => {
          set([]);
          input("125");
          select("lost");
        }}
      >
        {t("Reiniciar", "Reset")}
      </button>
      <br />
    </>
  );
}
