# Guía de integración para Brayan

## Punto de partida

La versión pública y la versión React funcionan sin servicios externos. Las tres API aquí incluidas son prototipos para desarrollo en localhost. No tienen autenticación, aislamiento entre usuarios, persistencia ni un despliegue de producción. La memoria se comparte entre peticiones de un mismo proceso. No expongas estos procesos a internet. El sitio original está congelado en publicado/.

## Ejecutar los servicios

Con Node 24 y Python 3.12, abre una terminal en la raíz por proceso. En Windows puedes usar py -3.12 en lugar de python.

**Terminal 1, FlowPay**

```sh
cd flowpay/api
npm ci
npm run build
npm start
```

**Terminal 2, preparar Python desde la raíz**

```sh
python -m venv .venv
```

Windows PowerShell, sin cambiar la política de ejecución del sistema:

```powershell
.venv\Scripts\python.exe -m pip install -r game-server-control/api/requirements.txt -r ask-brayan/api/requirements.txt
.venv\Scripts\python.exe -m uvicorn main:app --app-dir game-server-control/api --host 127.0.0.1 --port 8100
```

**Terminal 3, Ask Brayan**

```powershell
.venv\Scripts\python.exe -m uvicorn main:app --app-dir ask-brayan/api --host 127.0.0.1 --port 8200
```

En macOS y Linux sustituye .venv\Scripts\python.exe por .venv/bin/python. Usa un proceso por servicio. Visita http://127.0.0.1:8100/docs y http://127.0.0.1:8200/docs para probar los contratos.

**Prueba de integración local**. Con FlowPay recién iniciado y sin pagos previos, desde la raíz ejecuta `.venv\Scripts\python.exe tests/check_api.py`. La prueba usa USD 125 ficticios en el servicio local y crea instancias de ambas apps FastAPI en memoria. Reinicia NestJS antes de repetir. La prueba de consola SSE es manual en /events.

## Orden de trabajo recomendado

1. **FlowPay**. Crea un adaptador HTTP en el frontend. Reserva /api/payments mediante un proxy local a 3100 y elimina el prefijo /api al reenviar. El botón de pago genera una clave nueva. Reintentar conserva la misma clave y el importe. Simula la pérdida de respuesta después de que el servidor haya confirmado el cargo. Nunca vuelvas a descontar el saldo en el cliente. En la base de datos usa una transacción y una restricción única por sesión y clave. Prueba concurrencia, saldo insuficiente y recarga. Dos sesiones con la misma clave deben permanecer aisladas.
2. **Game Server Control**. Conecta GET /state, las mutaciones y EventSource en /events. Sustituye el temporizador local por eventos. Cierra la suscripción al salir de la vista y comprueba reconexión sin duplicados. Conserva datos ficticios. Define permisos por sesión antes de añadir persistencia.
3. **Ask Brayan**. Conecta POST /ask desde un adaptador. Mantén un único conjunto de fichas aprobadas para la interfaz y la API. Actualmente facts.ts y api/facts.json son dos copias. El PDF no se indexa automáticamente. Si implementas RAG, limita la búsqueda a fichas autorizadas, conserva las fuentes y responde que falta información cuando corresponda. Las claves de proveedor solo se configuran en el servidor.
4. **Antes de publicar**. Limita uso, tamaño de peticiones y duración de sesiones, valida entradas y errores, restringe orígenes, añade métricas sin datos personales y pruebas automatizadas de las rutas. Prueba teclado, móvil, español e inglés. Publica frontend y API en entornos de prueba antes de sustituir la versión en vivo.

No atribuir a estas demos la arquitectura, clientes ni resultados de los empleadores. Las cifras históricas deben mantenerse separadas de los datos del simulador.
