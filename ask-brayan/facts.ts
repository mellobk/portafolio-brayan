import { roles } from "../shared/roles";
export const facts = [
  [
    "react frontend interfaces componentes javascript typescript next nextjs",
    "Neostella · MercadoLibre",
    "En Neostella lideró decisiones de arquitectura con React y TypeScript, creó componentes reutilizables y optimizó el renderizado. En MercadoLibre modernizó una aplicación React con microfrontends.",
    "At Neostella he led React and TypeScript architecture, built reusable components and optimized rendering. At MercadoLibre he modernized a React app with micro-frontends.",
  ],
  [
    "microservicios microservices backend nest nestjs node nodejs autenticacion authentication api apis pin sms",
    "Kiwi",
    "Migró la autenticación de un monolito Node.js y Express a un microservicio NestJS. Implementó el acceso con PIN en Next.js.",
    "He moved authentication from a Node.js and Express monolith to a NestJS microservice and built PIN login in Next.js.",
  ],
  [
    "liderando liderado liderar liderazgo equipos equipo mentoria mentor mentoring mentored liderazgo leadership lead led teams people management",
    "Neostella",
    "Definió prácticas de arquitectura, revisó código y acompañó a desarrolladores. El CV indica liderazgo técnico, sin especificar el tamaño del equipo.",
    "He set architecture practices, reviewed code and mentored developers. His résumé documents technical leadership without specifying team size.",
  ],
  [
    "stack tecnologias technologies domina herramientas tools skills lenguajes programming frameworks lenguajes",
    "CV · Technical skills",
    "Trabaja con React, Next.js, TypeScript, Node.js y NestJS. También tiene experiencia con Python, FastAPI, Ruby on Rails, Go, PHP y Laravel.",
    "He works with React, Next.js, TypeScript, Node.js and NestJS. He also has experience with Python, FastAPI, Ruby on Rails, Go, PHP and Laravel.",
  ],
  [
    "ia ai inteligencia artificial llm rag claude embeddings pgvector assistant asistente generativa generative",
    "Kiwi · Growth Acceleration Partners",
    "Contribuyó a un asistente con RAG que consultaba información de la empresa mediante Claude, embeddings de OpenAI y pgvector. También integró modelos de lenguaje para automatizar tareas.",
    "He contributed to a RAG assistant using Claude, OpenAI embeddings and pgvector to retrieve company information. He also integrated language models to automate tasks.",
  ],
  [
    "anios anos years trayectoria background perfil profile resumen summary quien who senior experiencia experience",
    "CV · Professional summary",
    "Brayan es desarrollador full stack con más de nueve años de experiencia en software, incluyendo fintech y comercio electrónico. Su trayectoria documentada comienza en 2017.",
    "Brayan is a full stack developer with over nine years of software experience, including fintech and e-commerce. His documented career starts in 2017.",
  ],
  [
    "english ingles idiomas spanish espanol b2 languages bilingue idioma",
    "CV · Languages",
    "Su idioma nativo es el español y su nivel de inglés es B2.",
    "He is a native Spanish speaker with B2 English.",
  ],
  [
    "ubicacion vive ubicado ciudad colombia medellin location based live lives timezone",
    "CV",
    "Está en Medellín, Colombia (UTC−5).",
    "He is based in Medellín, Colombia (UTC−5).",
  ],
  [
    "pagos pagos fintech transacciones tiempo real payments real time queues colas aws sqs resultados logros impact achievements",
    "Kiwi",
    "Integró desembolsos en tiempo real. Implementó reintentos con Amazon SQS FIFO y un panel de seguimiento en React.",
    "He integrated real-time funding. He built retries with Amazon SQS FIFO and a React monitoring dashboard.",
  ],
  [
    "pruebas automatizadas tests testing qa cobertura coverage jest cypress playwright",
    "MercadoLibre · Reverstar",
    "Probó componentes de React en MercadoLibre con Jest y React Testing Library. En Reverstar automatizó pruebas unitarias y de extremo a extremo.",
    "He tested React components with Jest and React Testing Library at MercadoLibre. At Reverstar he automated unit and end-to-end tests.",
  ],
  [
    "juegos videojuego python fastapi server servidores proyectos personal games project projects gaming rcon",
    "CV · Game Server Automation Platform",
    "Su plataforma personal de automatización utilizó FastAPI, Python y React. Contaba con unos 40 módulos y entre 30 y 40 usuarios activos.",
    "His personal automation platform used FastAPI, Python and React. It had about 40 modules and 30–40 active users.",
  ],
  [
    "estudios formacion universidad education university degree itm",
    "CV · Education",
    "Cursó estudios de ingeniería en el ITM de Medellín. El CV no confirma un título obtenido.",
    "He completed engineering coursework at ITM in Medellín. His résumé does not confirm a degree.",
  ],
  [
    "datos databases database mysql sql postgres postgresql redis mongo mongodb prisma typeorm",
    "CV · Technical skills",
    "Su experiencia incluye PostgreSQL, MySQL, MongoDB, Redis, Prisma y TypeORM.",
    "His experience includes PostgreSQL, MySQL, MongoDB, Redis, Prisma and TypeORM.",
  ],
  [
    "contacto contactar correo email contact linkedin",
    "CV",
    "Puedes escribirle desde la sección Hablemos por correo o LinkedIn.",
    "Use the contact section to reach him by email or LinkedIn.",
  ],
  [
    "empresas companies employers trabajado trabajo worked career empleos",
    "CV · Work experience",
    ...Array(2).fill(roles.map((r) => r[0]).join(" · ")),
  ],
  ...roles.map(([company, role, date, es, en]) => [
    company,
    company + " · " + date,
    role + ". " + es,
    role + ". " + en,
  ]),
];
