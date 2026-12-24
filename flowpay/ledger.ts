export type Mode = "lost" | "fail" | "ok";
export type Payment = {
  id: number;
  amount: number;
  attempts: number;
  status: Mode | "declined";
};
export const balance = (rows: Payment[]) =>
  5000 -
  rows.reduce(
    (sum, p) => sum + (["ok", "lost"].includes(p.status) ? p.amount : 0),
    0,
  );
export function charge(
  rows: Payment[],
  amount: number,
  mode: Mode,
  id = rows.length + 1,
): Payment[] {
  if (!Number.isSafeInteger(amount) || amount < 1)
    throw Error("Invalid amount");
  const old = rows.find((p) => p.id === id);
  if (old && amount !== old.amount) throw Error("Idempotency conflict");
  if (old?.status === "declined") return rows;
  const status =
    old && old.status !== "fail"
      ? "ok"
      : !old && mode === "fail"
        ? "fail"
        : amount > balance(rows)
          ? "declined"
          : old
            ? "ok"
            : mode;
  return [
    { id, amount, status, attempts: (old?.attempts || 0) + 1 },
    ...rows.filter((p) => p.id !== id),
  ];
}
