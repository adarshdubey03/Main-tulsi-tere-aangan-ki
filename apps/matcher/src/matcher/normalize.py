import json
import re
import unicodedata
from pathlib import Path

RESOURCES = Path(__file__).with_name("resources")
ALIASES = json.loads((RESOURCES / "aliases.json").read_text(encoding="utf-8"))
STOP = set((RESOURCES / "stopwords.txt").read_text(encoding="utf-8").splitlines())


def normalize(text: str) -> list[str]:
    terms = re.findall(r"\w+", unicodedata.normalize("NFKC", text).casefold())
    words = [ALIASES.get(token, token) for token in terms if token not in STOP]
    if "earphone" in words:
        words = ["case" if word == "box" else word for word in words]
    return words
