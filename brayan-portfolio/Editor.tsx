import { useState, useEffect, useRef } from "react";
const profile = `export const brayan = {
  name: "Brayan Manrique",
  role: "Senior Full Stack Developer",
  city: "Medellín, CO",
  careerStart: 2017,
  stack: {
    ui: ["React", "Next.js"],
    api: ["Node.js", "NestJS"],
    data: ["PostgreSQL", "Redis"]
  },
  languages: ["ES", "EN (B2)"]
} as const;`;

export function Editor({ en }: { en: boolean }) {
  const [n, setN] = useState(profile.length),
    [label, setLabel] = useState("✓ TypeScript");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const o = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setN(0);
        o.disconnect();
      }
    });
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (n >= profile.length) return;
    const id = setTimeout(() => setN(Math.min(profile.length, n + 3)), 24);
    return () => clearTimeout(id);
  }, [n]);
  return (
    <div className="editor" ref={ref}>
      <div className="tools">
        <span className="lights" />
        <span className="file">
          <b>TS</b> brayan.ts
        </span>
        <button aria-label={en ? "Replay" : "Repetir"} onClick={() => setN(0)}>
          ↻
        </button>
        <button
          aria-label={en ? "Copy" : "Copiar"}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(profile);
              setLabel(en ? "Copied" : "Copiado");
            } catch {
              setLabel(en ? "Select manually" : "Selecciona el código");
            }
          }}
        >
          ⧉
        </button>
      </div>
      <pre>
        <code id="source">
          {profile.split("\n").map((_, i) => (
            <span key={i}>
              {(profile.slice(0, n).split("\n")[i] || "")
                .match(/"[^"]*"?|\w+|./gu)
                ?.map((v, j) => (
                  <b
                    key={j}
                    className={
                      v.startsWith('"')
                        ? "str"
                        : /^\d/.test(v)
                          ? "num"
                          : v === "brayan"
                            ? "name"
                            : /^(export|const|as)$/.test(v)
                              ? "keyword"
                              : /^\w/.test(v)
                                ? "prop"
                                : "punct"
                    }
                  >
                    {v}
                  </b>
                ))}
            </span>
          ))}
        </code>
      </pre>
      <div className="bar">
        <span>{label}</span>UTF-8
      </div>
    </div>
  );
}
