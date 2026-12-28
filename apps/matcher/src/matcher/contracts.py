import json
from pathlib import Path

from jsonschema import Draft7Validator

CONTRACTS = Path(__file__).resolve().parents[4] / "contracts" / "matching"


def load(name: str) -> dict:
    return json.loads((CONTRACTS / name).read_text(encoding="utf-8"))


validate = Draft7Validator(load("v1.schema.json")).validate
