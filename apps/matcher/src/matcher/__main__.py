import json

from .contracts import load, validate
from .rank import best_match


def main() -> None:
    data = load("sample-input.json")
    validate(data)
    result = {"version": 1, "matches": best_match(data["reports"])}
    validate(result)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
