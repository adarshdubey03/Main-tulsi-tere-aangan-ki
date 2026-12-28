import pytest
from jsonschema import ValidationError

from matcher.contracts import load, validate
from matcher.normalize import normalize
from matcher.rank import best_match


def test_shared_contract():
    data = load("sample-input.json")
    expected = load("sample-output.json")
    validate(data)
    validate(expected)
    assert best_match(data["reports"]) == expected["matches"]


def test_reject_private_data():
    data = load("sample-input.json")
    data["reports"][0]["proof"] = "private"
    with pytest.raises(ValidationError):
        validate(data)


def test_no_self_match_or_empty_matches():
    loss, found = load("sample-input.json")["reports"][:2]
    assert best_match([]) == []
    assert best_match([loss, {**found, "author_key": loss["author_key"]}]) == []
    assert best_match([{**loss, "description": "lost a"}, found]) == []
    assert best_match([loss, {**found, "description": "wallet"}]) == []


def test_contextual_alias():
    assert normalize("Lunch box") == ["lunch", "box"]
    assert normalize("Bluetooth earbuds box") == ["wireless", "earphone", "case"]
