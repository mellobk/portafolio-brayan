# Brayan Manrique · Portafolio y tres demos

**Autores**: Brayan Manrique ([@mellobk](https://github.com/mellobk)) y Laura Muñoz Perez ([@laump180](https://github.com/laump180)), coautora: dirección visual, UX y selección de contenidos.

**Empieza aquí.** Extrae todo el ZIP antes de abrir los archivos. La web actual está en https://brayan-manrique-fullstack.laump180.chatgpt.site y sigue funcionando de forma independiente. Este paquete no se sincroniza con el sitio.

## Ver la versión actual sin instalar nada

Abre **publicado/index.html** en un navegador. Esta carpeta conserva el HTML, JavaScript, estilos, foto y CV del sitio. La copia de código al portapapeles y la IA local pueden depender de los permisos del navegador. Si prefieres usar un servidor local, ejecuta `python -m http.server 8080 --bind 127.0.0.1 --directory publicado` desde la raíz y visita http://127.0.0.1:8080.

## Editar con Visual Studio Code

Abre la carpeta completa que contiene este README. Usa Node 24 y npm 11. Desde una terminal en la raíz ejecuta los comandos en orden. La primera instalación necesita internet.

```sh
npm ci
npm run dev
```

Abre la dirección que muestre Vite, normalmente http://localhost:5173/. Para detenerlo, pulsa Ctrl+C. Prueba también las rutas con la barra final.

| Ruta web | Código | Propósito |
| --- | --- | --- |
| / | brayan-portfolio/App.tsx y Editor.tsx | Portafolio bilingüe y perfil animado |
| /flowpay/ | flowpay/Flow.tsx y ledger.ts | Pagos ficticios y reintentos |
| /ask-brayan/ | ask-brayan/Ask.tsx y facts.ts | Preguntas sobre las fichas del CV |
| /game-server-control/ | game-server-control/Game.tsx | Jugadores, módulos, eventos y métricas simulados |

Las cuatro entradas comparten el proyecto Vite, el selector de idioma, tipos y estilos. Conserva la raíz, main.tsx, shared/ y public/ al trabajar con ellas. Las demos tienen rutas separadas dentro de este proyecto. Para disponer de repositorios individuales en el futuro, habrá que separar sus dependencias comunes. Las carpetas api/ sí se ejecutan por separado.

## Verificación y entrega

```sh
npm test
npm run build
npm run preview
```

El build comprueba TypeScript y genera las cuatro páginas en dist/. El comando preview sirve esa carpeta por HTTP. Para compartir en un alojamiento estático usa el contenido completo de dist/ y comprueba las cuatro rutas. El ZIP incluye una compilación de referencia. Cada build la reemplaza. La página HTML de producción depende de módulos y requiere HTTP. Para doble clic usa publicado/index.html.

**Estado**. Las interfaces React simulan en el navegador y se reinician al recargar. Las API de ejemplo están desacopladas. El material de Brayan incluye foto, dirección de correo y un PDF con celular. Revisar antes de subir a un repositorio abierto. No se incluyen credenciales, dependencias instaladas ni permisos de publicación. No usar dinero ni datos de clientes reales.

## Publicar en GitHub Pages

Las tres demos funcionan solo en el frontend: FlowPay calcula saldo e idempotencia en `flowpay/ledger.ts`, Game Server Control simula métricas en el navegador y Ask Brayan busca en `ask-brayan/facts.ts`. No llaman a ninguna API, así que el sitio es 100 % estático. Las carpetas `api/` son material de referencia y GitHub Pages no las ejecuta.

1. Crea el repositorio en GitHub y sube el código a la rama `main`.
2. En **Settings → Pages → Build and deployment**, elige **Source: GitHub Actions**.
3. Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que corre `npm ci`, `npm test`, `npm run build` y publica `dist/`.

El sitio queda en `https://<usuario>.github.io/<repositorio>/`. Vite usa `base: "./"`, así que funciona en cualquier subruta sin configuración adicional.

## Guías

- BRAYAN.md propone cómo pasar de las simulaciones a servicios persistentes.
- LAURA.md contiene una ficha reutilizable y la lista de validaciones de diseño.
- Cada carpeta tiene un README. Los contratos de FlowPay están en flowpay/api/openapi.json. FastAPI genera los otros dos en /docs y /openapi.json.
- Para publicar cambios en el sitio actual hace falta un despliegue posterior. No hay sincronización ni repositorio de GitHub creado.
