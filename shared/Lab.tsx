import { useState } from "react";
import type { Translate } from "./types";
import Flow from "../flowpay/Flow";
import Game from "../game-server-control/Game";
import Ask from "../ask-brayan/Ask";
export const projects = [
  { title: "FlowPay", slug: "flowpay", Demo: Flow },
  { title: "Ask Brayan", slug: "ask-brayan", Demo: Ask },
  { title: "Game Server Control", slug: "game-server-control", Demo: Game },
];
export function Lab({ t, only }: { t: Translate; only?: string }) {
  const [active, setActive] = useState(only || "flowpay");
  return (
    <>
      {!only && (
        <div className="switch">
          {projects.map((p) => (
            <button
              key={p.slug}
              aria-pressed={active === p.slug}
              onClick={() => setActive(p.slug)}
            >
              {p.title}
            </button>
          ))}
        </div>
      )}
      <div id="workspace">
        {projects
          .filter((p) => !only || p.slug === only)
          .map(({ slug, Demo }) => (
            <div key={slug} hidden={active !== slug}>
              <Demo t={t} active={slug === active} />
            </div>
          ))}
        {!only && (
          <a className="minor" href={"./" + active + "/"}>
            {t("Abrir demo independiente", "Open standalone demo")}
          </a>
        )}
      </div>
    </>
  );
}
