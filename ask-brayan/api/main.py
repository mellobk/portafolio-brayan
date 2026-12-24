"""Extractive search on the curated CV. No outbound requests."""
from pathlib import Path
import json
import re
import unicodedata
from typing import Literal
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="Ask Brayan • Local demo")
facts = json.loads(Path(__file__).with_name("facts.json").read_text(encoding="utf-8"))


class Query(BaseModel):
    question: str = Field(min_length=1, max_length=300)
    language: Literal["es", "en"] = "es"


def words(text):
    normalized = unicodedata.normalize("NFD", text.lower())
    simple = "".join(c for c in normalized if not unicodedata.combining(c))
    return set(re.findall("[a-z0-9]+", simple.replace(".js", "js")))


@app.post("/ask")
def ask(data: Query):
    terms = words(data.question) - {"trabajado", "experiencia", "experience", "worked"}
    scores = [len(terms & words(row[0])) for row in facts]
    if not max(scores):
        return {"answer": None, "sources": []}
    row = facts[scores.index(max(scores))]
    return {"answer": row[2 if data.language == "es" else 3], "sources": [row[1]]}
