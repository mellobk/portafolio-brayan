"""Single-process simulation using fake players only."""
import asyncio
import json
from typing import Literal
from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, StrictBool

app = FastAPI(title="Game Server Control • Local demo")
modules = {"backups": True, "events": False, "welcome": True}
players = ["Nova", "Pixel", "Atlas"]


class Toggle(BaseModel):
    enabled: StrictBool


@app.get("/state")
async def state():
    return {"players": list(players), "modules": dict(modules), "simulated": True}


@app.put("/modules/{name}")
async def toggle(name: str, data: Toggle):
    if name not in modules:
        raise HTTPException(404, "Unknown module")
    modules[name] = data.enabled
    return await state()


@app.post("/players/{name}")
async def join(name: Literal["Nova", "Pixel", "Atlas", "Echo", "Luna", "Max", "Nox", "Sol"]):
    if name not in players:
        players.append(name)
    return await state()


@app.delete("/players/{name}")
async def remove(name: str):
    if name not in players:
        raise HTTPException(404, "Unknown player")
    players.remove(name)
    return await state()


@app.get("/events")
async def events():
    async def stream():
        while True:
            yield "data: " + json.dumps(await state()) + "\n\n"
            await asyncio.sleep(2)
    return StreamingResponse(stream(), media_type="text/event-stream")
