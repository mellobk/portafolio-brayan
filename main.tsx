import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./brayan-portfolio/App";
import { Lab, projects } from "./shared/Lab";
import "./shared/site.css";
function Root() {
  const [en, setEn] = useState(false);
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "es";
  }, [en]);
  const t = (es: string, eng: string) => (en ? eng : es);
  const project = projects.find((p) =>
    location.pathname.split("/").includes(p.slug),
  );
  return project ? (
    <main>
      <nav>
        <a className="logo" href="../">
          BM / {project.title}
        </a>
        <span
          className="demo-badge"
          title={t(
            "Todo se calcula en tu navegador. Sin servidor ni datos reales.",
            "Everything runs in your browser. No server, no real data.",
          )}
        >
          {t("Demo · sin servidor", "Demo · no server")}
        </span>
        <button onClick={() => setEn(!en)}>{en ? "ES" : "EN"}</button>
      </nav>
      <Lab t={t} only={project.slug} />
    </main>
  ) : (
    <App {...{ t, en, setEn }} />
  );
}
createRoot(document.getElementById("root")!).render(<Root />);
