"""Run with FlowPay API on port 3100, using a fresh process."""
from importlib.util import spec_from_file_location, module_from_spec
from pathlib import Path
import httpx
from fastapi.testclient import TestClient

def client(folder):
    path = Path(__file__).resolve().parents[1] / folder / "api" / "main.py"
    spec = spec_from_file_location(folder, path)
    mod = module_from_spec(spec)
    spec.loader.exec_module(mod)
    return TestClient(mod.app)

game = client("game-server-control")
assert game.post("/players/Echo").json()["players"].count("Echo") == 1
assert game.post("/players/Echo").json()["players"].count("Echo") == 1
assert game.put("/modules/events", json={"enabled": True}).json()["modules"]["events"]
assert game.delete("/players/Echo").status_code == 200
assert game.put("/modules/unknown", json={"enabled": True}).status_code == 404
ask = client("ask-brayan")
assert "React" in ask.post("/ask", json={"question":"¿Qué experiencia tiene en React?"}).json()["answer"]
assert "B2" in ask.post("/ask", json={"question":"English?", "language":"en"}).json()["answer"]
assert ask.post("/ask", json={"question":"Sueldo"}).json()["sources"] == []
print("FastAPI OK")
with httpx.Client(base_url="http://127.0.0.1:3100",trust_env=False) as c:
    def pay(n):
        return c.post("/payments",headers={"Idempotency-Key":"demo-01"},json={"amount":n})
    assert pay(125).json()["balance"] == 4875
    assert pay(125).json()["duplicate"]
    assert pay(500).status_code == 409
    assert c.get("/payments").json()["balance"] == 4875
print("NestJS OK")
