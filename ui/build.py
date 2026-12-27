"""Bundle the editable interface as one offline HTML file. Python 3.10+."""

import argparse
import sys
from pathlib import Path

UI = Path(__file__).resolve().parent
OUT = UI.parent / "START.html"
PARTS = {"STYLE": "styles.css", "ART": "art.svg", "APP": "app.js"}


def render():
    text = (UI / "main.html").read_text(encoding="utf-8")
    for name, path in PARTS.items():
        slot = f"%%{name}%%"
        if text.count(slot) != 1:
            raise ValueError(f"Expected one slot for {name}")
        fragment = (UI / path).read_text(encoding="utf-8")
        if name == "APP" and "</script" in fragment.casefold():
            raise ValueError("Escape the closing script tag in app.js")
        text = text.replace(slot, fragment)
    return (text.rstrip() + "\n").encode("utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Compare without changing the file")
    args = parser.parse_args()
    data = render()
    if args.check:
        ok = OUT.is_file() and OUT.read_bytes() == data
        print("START.html is current." if ok else "Run python3 ui/build.py to refresh START.html.")
        return 0 if ok else 1
    if OUT.is_symlink():
        raise ValueError("Refusing to replace a symbolic link")
    OUT.write_bytes(data)
    print("Bundled START.html")
    return 0


if __name__ == "__main__":
    sys.exit(main())
