# Game Server Control

Desde la raíz ejecuta npm ci y npm run dev. Abre /game-server-control/. Las series y jugadores de Game.tsx son sintéticos. Prueba la API por separado en http://127.0.0.1:8100/docs con BRAYAN.md. GET /state lista el estado, PUT /modules/events recibe {"enabled":true}, POST y DELETE /players/Echo cambian la lista. GET /events transmite el estado cada dos segundos mediante SSE. Ningún comando se envía a un juego real.
