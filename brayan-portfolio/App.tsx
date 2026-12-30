import { useEffect, useRef, useState } from "react";
import { Editor } from "./Editor";
import { roles } from "../shared/roles";
import { Lab } from "../shared/Lab";
import type { Translate } from "../shared/types";
export function App({
  t,
  en,
  setEn,
}: {
  t: Translate;
  en: boolean;
  setEn: (x: boolean) => void;
}) {
  const [menu, setMenu] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu) return;
    const desktop = window.matchMedia("(min-width: 901px)");
    const close = () => setMenu(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [menu]);
  const skills = [
    [
      "Frontend",
      "React · Next.js · TypeScript · Redux · Zustand · TanStack Query",
    ],
    [
      "Backend",
      "Node.js · NestJS · Express · Python · FastAPI · Ruby on Rails · Go",
    ],
    [
      t("Datos y mensajería", "Data & messaging"),
      "PostgreSQL · MySQL · MongoDB · Redis · Amazon SQS FIFO",
    ],
    [
      t("IA aplicada", "Applied AI"),
      "Claude · RAG · OpenAI embeddings · pgvector",
    ],
    [
      t("Pruebas", "Testing"),
      "Jest · React Testing Library · Playwright · Cypress",
    ],
    ["DevOps", "AWS · Docker · Git · CI/CD"],
  ];
  const cases = [
    [
      "Kiwi",
      t("Integración de pagos", "Payment integration"),
      t("Transacciones en tiempo real", "Real-time transactions"),
      t(
        "El equipo necesitaba gestionar los desembolsos y detectar transacciones fallidas.",
        "The team needed to manage funding and identify failed transactions.",
      ),
      t(
        "Integré una API en tiempo real. Usé una cola FIFO para mantener el orden de los reintentos y construí un panel en React para revisar los fallos.",
        "I integrated a real-time API, used a FIFO queue to preserve retry order and built a React dashboard for failures.",
      ),
    ],
    [
      "MercadoLibre Colombia",
      t("Pruebas automatizadas", "Automated testing"),
      t("Modernización de interfaces", "Frontend modernization"),
      t(
        "El equipo modernizaba una aplicación React en producción mientras seguía entregando cambios.",
        "The team was modernizing a production React application while continuing to ship changes.",
      ),
      t(
        "Refactoricé componentes y trabajé en la separación de la aplicación en microfrontends. Implementé despliegues graduales y probé componentes con Jest y React Testing Library.",
        "I refactored components, helped split the app into micro-frontends and implemented staged releases. I tested React components with Jest and React Testing Library.",
      ),
    ],
    [
      t("Proyecto personal", "Personal project"),
      t("≈40 módulos", "≈40 modules"),
      t("Automatización de servidores", "Server automation"),
      t(
        "Entre 30 y 40 usuarios activos utilizaban una plataforma que necesitaba cambiar automatizaciones sin interrumpir el servicio.",
        "A platform with 30–40 active users needed to switch automations without interrupting service.",
      ),
      t(
        "Desarrollé un servicio en FastAPI y separé las automatizaciones en módulos concurrentes. Cada módulo se puede activar sin reiniciar el servidor. El panel recibe registros en tiempo real mediante Server-Sent Events.",
        "I built a FastAPI service and split automation into concurrent modules. Each module can be enabled without restarting the server. The dashboard receives live logs via Server-Sent Events.",
      ),
    ],
  ];
  return (
    <>
      <a href="#top" className="skip-link">
        {t("Saltar al contenido", "Skip to content")}
      </a>
      <header>
        <nav
          aria-label={t("Navegación principal", "Main navigation")}
          className={menu ? "open" : ""}
          onKeyDown={(event) => {
            if (menu && event.key === "Escape") {
              setMenu(false);
              toggle.current?.focus();
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
          }}
          onClick={(event) => {
            if ((event.target as Element).closest("a")) setMenu(false);
          }}
        >
          <a className="logo" href="#top" aria-label="Brayan Manrique">
            <span>&lt;</span> BM <span>/&gt;</span>
          </a>
          <button
            ref={toggle}
            type="button"
            className="menu"
            aria-controls="section-links"
            aria-expanded={menu}
            aria-label={menu ? t("Cerrar menú", "Close menu") : t("Abrir menú", "Open menu")}
            onClick={() => setMenu((open) => !open)}
          >
            <span aria-hidden="true">{menu ? "×" : "☰"}</span>
          </button>
          <div className="row" id="section-links">
            <a href="#about">{t("Sobre mí", "About")}</a>
            <a href="#experience">{t("Experiencia", "Experience")}</a>
            <a href="#skills">{t("Tecnologías", "Skills")}</a>
            <a href="#cases">{t("Casos", "Case studies")}</a>
            <a href="#lab">{t("Proyectos", "Projects")}</a>
          </div>
          <button
            id="lang"
            aria-label={t("Cambiar a inglés", "Switch to Spanish")}
            onClick={() => { setMenu(false); setEn(!en); }}
          >
            {en ? "ES" : "EN"}
          </button>
          <a className="btn" href="#contact">
            {t("Contacto", "Contact")}
          </a>
        </nav>
      </header>
      <main id="top" tabIndex={-1}>
        <section className="hero">
          <div className="intro">
            <div className="eyebrow">
              <span>{t("Hola, soy", "Hi, I’m")}</span>
            </div>
            <h1>
              Brayan
              <br />
              <span>Manrique</span>
              <i>.</i>
            </h1>
            <h3>Senior Full Stack Developer</h3>
            <p>
              {t(
                "Desarrollo aplicaciones web y servicios en tiempo real para fintech y comercio electrónico con React, TypeScript y Node.js.",
                "I build web applications and real-time services for fintech and e-commerce with React, TypeScript and Node.js.",
              )}
            </p>
            <div className="actions">
              <a className="btn primary" href="#experience">
                {t("Ver experiencia", "View experience")}
              </a>
              <a
                className="btn"
                href={import.meta.env.BASE_URL + "Brayan-Manrique-CV.pdf"}
                download
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6" />
                </svg>
                <span>{t("Descargar CV", "Download CV")}</span>
              </a>
            </div>
          </div>
          <div className="portrait">
            <svg className="art" viewBox="0 0 500 500" aria-hidden="true">
              <defs>
                <pattern
                  id="dots"
                  width="15"
                  height="15"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="3" cy="3" r="1.6" fill="#8be8d0" />
                </pattern>
              </defs>
              <rect
                x="350"
                y="305"
                width="135"
                height="140"
                fill="url(#dots)"
                opacity=".6"
              />
              <ellipse
                cx="250"
                cy="256"
                rx="266"
                ry="108"
                transform="rotate(-29 250 256)"
                fill="none"
                stroke="#ff9766"
                strokeWidth="2.3"
              />
              <circle cx="474" cy="115" r="6" fill="#ff9766" />
            </svg>
            <img
              src={import.meta.env.BASE_URL + "brayan.webp"}
              alt="Brayan Alexander Manrique Bonilla"
            />
            <svg className="art" viewBox="0 0 500 500" aria-hidden="true">
              <path
                transform="rotate(-29 250 256)"
                d="M-16 256 A266 108 0 0 0 516 256"
                stroke="#ff996b"
                strokeWidth="2.3"
                fill="none"
              />
              <g
                stroke="#ff9a69"
                strokeWidth="7"
                transform="translate(90 88) rotate(12)"
              >
                <path d="M0 -32V32M-32 0H32M-23 -23L23 23M23 -23L-23 23" />
              </g>
              <path
                d="M410 54Q411 76 430 77Q411 79 410 101Q408 79 389 77Q408 76 410 54"
                fill="#87e4cf"
              />
              <circle cx="54" cy="415" r="6" fill="#ff996b" />
            </svg>
          </div>
        </section>
        <div className="facts">
          <div>
            <strong>
              9<span className="accent">+</span>
            </strong>
            <small>{t("Años de experiencia", "Years of experience")}</small>
          </div>
          <div>
            <strong>7</strong>
            <small>{t("Empresas", "Companies")}</small>
          </div>
          <div>
            <strong>
              Medellín<span className="accent">.</span>
            </strong>
            <small>Colombia · UTC−5</small>
          </div>
        </div>
        <section id="about" className="split">
          <Editor en={en} />
          <div>
            <h2>{t("Sobre mí", "About me")}</h2>
            <p>
              {t(
                "Mi trabajo abarca todo el recorrido de un clic, desde la interfaz que ves hasta la base de datos que guarda el cambio.",
                "My work spans the whole journey of a click, from the interface you see to the database that stores the change.",
              )}
            </p>
            <p>
              {t(
                "Empecé construyendo aplicaciones web y desplegándolas en servidores privados. En MercadoLibre trabajé en la modernización de una aplicación de gran escala en React.",
                "I started out building web applications and deploying them on private servers. At MercadoLibre, I worked on modernizing a large React application.",
              )}
            </p>
            <p>
              {t(
                "En Kiwi trabajé en ambos extremos de una transacción, desde la API que la procesaba hasta el panel que mostraba los fallos. También he acompañado a otros desarrolladores con mentorías y revisiones de código.",
                "At Kiwi, I worked on both sides of a transaction, from the API that processed it to the dashboard that surfaced failures. I also mentor developers and review code.",
              )}
            </p>
            <p className="accent">
              {t("Español nativo · Inglés B2", "Native Spanish · English B2")}
            </p>
          </div>
        </section>
        <section id="experience">
          <h2>{t("Experiencia", "Experience")}</h2>
          <p>
            {t(
              "De mis primeras aplicaciones web a los servicios financieros en tiempo real. Explora mis aportes en cada equipo.",
              "From my first web apps to real-time financial services. Explore my contributions to each team.",
            )}
          </p>
          <br />
          <div id="jobs">
            {roles.map(([company, title, date, es, eng], i) => (
              <details key={company} open={i === 0}>
                <summary>
                  <b>{company}</b>
                  <span>{title}</span>
                  <time>{date}</time>
                </summary>
                <p>{t(es, eng)}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="skills">
          <h2>{t("Tecnologías", "Technical skills")}</h2>
          <div className="skills">
            {skills.map(([a, b]) => (
              <article key={a}>
                <h3>{a}</h3>
                <p>{b}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="cases">
          <h2>{t("Casos de estudio", "Case studies")}</h2>
          <p>
            {t(
              "Una selección de aportes de mi hoja de vida. El código, las pantallas y los diseños internos son privados.",
              "Selected contributions from my résumé. The code, screens and internal designs remain private.",
            )}
          </p>
          <div className="studies">
            {cases.map(([a, b, c, d, e]) => (
              <article key={a}>
                <small>{a}</small>
                <strong>{b}</strong>
                <h3>{c}</h3>
                <p>{d}</p>
                <details>
                  <summary>{t("Mi aporte", "My contribution")}</summary>
                  <p>{e}</p>
                </details>
              </article>
            ))}
          </div>
        </section>
        <section id="lab">
          <h2>{t("Proyectos interactivos", "Interactive projects")}</h2>
          <p>
            {t(
              "Demos independientes creadas para el portafolio. Los pagos y los servidores son simulados. Ask Brayan consulta la hoja de vida.",
              "Independent portfolio demos. Payments and server activity are simulated. Ask Brayan uses the résumé.",
            )}
          </p>
          <Lab t={t} />
        </section>
        <footer id="contact">
          <h2>{t("Hablemos", "Let’s talk")}</h2>
          <div className="row">
            <a
              className="btn"
              href="mailto:brayanalexandermanriquebonilla@hotmail.com"
            >
              {t("Correo", "Email")}
            </a>
            <a
              className="btn"
              href="https://www.linkedin.com/in/brayan-alexander-manrique-bonilla-8076531a7/"
            >
              LinkedIn
            </a>
          </div>
          <p className="credits">
            {t("Coautora:", "Co-author:")}{" "}
            <a href="https://github.com/laump180">Laura Muñoz Perez</a>
          </p>
        </footer>
      </main>
    </>
  );
}
