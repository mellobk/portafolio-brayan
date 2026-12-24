import { useState, useEffect } from "react";
import type { Translate } from "../shared/types";
const names = ["Nova", "Pixel", "Atlas", "Echo", "Luna", "Max", "Nox", "Sol"];
const initial = () => ({
  online: true,
  players: names.slice(0, 3),
  mods: [true, false, true],
  samples: [42],
  tick: 0,
  logs: [] as [string, string, string][],
});
type State = ReturnType<typeof initial>;
function log(s: State, es: string, en: string): State {
  const line: [string, string, string] = [
    new Date().toLocaleTimeString(),
    es,
    en,
  ];
  return { ...s, logs: [line, ...s.logs].slice(0, 35) };
}
export default function Game({ t, active }: { t: Translate; active: boolean }) {
  const [s, set] = useState(initial);
  useEffect(() => {
    if (!active || !s.online) return;
    const id = setInterval(() => {
      const noise = Math.random() * 7;
      set((prev) => {
        if (!prev.online) return prev;
        const tick = prev.tick + 1,
          load = Math.round(
            10 +
              prev.players.length * 6 +
              prev.mods.filter(Boolean).length * 7 +
              noise,
          );
        let next = {
          ...prev,
          tick,
          samples: [...prev.samples, load].slice(-40),
        };
        if (tick % 5 === 0)
          next = log(next, "Latido " + load + "%", "Heartbeat " + load + "%");
        if (prev.mods[0] && tick % 10 === 0)
          next = log(next, "Copia completada", "Backup complete");
        if (prev.mods[1] && tick % 6 === 0)
          next = log(next, "Lluvia de meteoros", "Meteor shower");
        return next;
      });
    }, 1500);
    return () => clearInterval(id);
  }, [s.online, active]);
  function join() {
    const p = names.find((n) => !s.players.includes(n));
    if (!p) return;
    set(
      log(
        { ...s, players: [...s.players, p] },
        (s.mods[2] ? "Hola, " : "Conexión: ") + p,
        (s.mods[2] ? "Welcome, " : "Connected: ") + p,
      ),
    );
  }
  return (
    <>
      <h3>Game Server Control</h3>
      <p>
        {t(
          "Servidor y métricas simulados. Activa módulos sin reiniciar.",
          "Simulated server and metrics. Toggle modules without restarting.",
        )}
      </p>
      <div className="metrics">
        <div>
          {t("Estado", "Status")}
          <strong>{s.online ? "Online" : "Offline"}</strong>
        </div>
        <div>
          {t("Jugadores", "Players")}
          <strong>{s.players.length}/8</strong>
        </div>
        <div>
          CPU<strong>{s.online ? s.samples.at(-1) : 0}%</strong>
        </div>
      </div>
      <svg className="spark" viewBox="0 0 390 100" preserveAspectRatio="none">
        <polyline
          fill="none"
          stroke="#83e4ce"
          strokeWidth="3"
          points={s.samples
            .map((v, i) => [10 * i, 100 - v].join(","))
            .join(" ")}
        />
      </svg>
      <div className="columns">
        <div className="box">
          {[
            t("Copias automáticas", "Backups"),
            t("Eventos", "Events"),
            t("Bienvenida", "Welcome"),
          ].map((m, i) => (
            <label key={i} className="module">
              {m}
              <input
                type="checkbox"
                disabled={!s.online}
                checked={s.mods[i]}
                onChange={() =>
                  set(
                    log(
                      { ...s, mods: s.mods.map((v, j) => (i === j ? !v : v)) },
                      m + (s.mods[i] ? " OFF" : " ON"),
                      m + (s.mods[i] ? " OFF" : " ON"),
                    ),
                  )
                }
              />
            </label>
          ))}
        </div>
        <div className="box">
          {s.players.map((p) => (
            <div key={p} className="line">
              {p}
              <button
                className="hot"
                onClick={() =>
                  set(
                    log(
                      { ...s, players: s.players.filter((n) => n !== p) },
                      "Salida: " + p,
                      "Disconnected: " + p,
                    ),
                  )
                }
              >
                {t("Desconectar", "Disconnect")}
              </button>
            </div>
          ))}
          <button
            className="minor"
            disabled={!s.online || s.players.length >= 8}
            onClick={join}
          >
            {t("Añadir jugador", "Add player")}
          </button>
        </div>
      </div>
      <div className="console">
        {s.logs.map(([date, es, en], i) => (
          <div key={i}>
            {date} · {t(es, en)}
          </div>
        ))}
      </div>
      <div className="row end">
        <button
          className="btn"
          onClick={() =>
            set(
              log(
                { ...s, players: [], online: !s.online, samples: [0] },
                s.online ? "Detenido" : "Iniciado",
                s.online ? "Stopped" : "Started",
              ),
            )
          }
        >
          {s.online
            ? t("Detener servidor", "Stop server")
            : t("Iniciar servidor", "Start server")}
        </button>
        <button onClick={() => set(initial())}>
          {t("Restablecer", "Reset")}
        </button>
      </div>
    </>
  );
}
