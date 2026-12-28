"""Tiny fixture baseline. No network, stored model or database writes."""

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from .normalize import normalize


def best_match(reports: list[dict]) -> list[dict]:
    """Score the fixture's first loss against its eligible finds."""
    loss = next((r for r in reports if r["kind"] == "LOST"), None)
    if not loss:
        return []
    finds = [
        r for r in reports if r["kind"] == "FOUND" and r["author_key"] != loss["author_key"]
    ]
    documents = [r["title"] + " " + r["description"] for r in [loss, *finds]]
    if not finds or not normalize(documents[0]):
        return []
    matrix = TfidfVectorizer(analyzer=normalize).fit_transform(documents)
    scores = cosine_similarity(matrix[0], matrix[1:])[0]
    index = min(range(len(finds)), key=lambda i: (-scores[i], finds[i]["id"]))
    if scores[index] <= 0:
        return []
    found = finds[index]
    return [{
        "lost_id": loss["id"],
        "found_id": found["id"],
        "lost_revision": loss["revision"],
        "found_revision": found["revision"],
        "score": round(float(scores[index]), 6),
    }]
