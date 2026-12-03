"""Generate our original two-tone icon set (solid two-tone style).

Style rules (every icon follows them, so any two match):
  - 24x24 grid, artwork kept inside 3..21
  - no outlines: the body is a solid, softly rounded shape at 40% opacity ("tone")
  - details are drawn on top in full colour: solid shapes ("fill") or 2px round lines ("line")
  - one colour only (currentColor), so icons follow the text colour
  - "soft": round the tone's sharp corners by stroking it in the same colour (value = stroke width)

Run:  python3 build.py   ->  icons/two-tone/*.svg, icons/icons.json, index.html, site/src/data/icons.json

Drawings live in iconset/batches/; add a new batch file there and list it in its __init__.py.
"""
import json

from iconset import batches, tweaks  # noqa: F401  (importing draws the set)
from iconset.registry import ICONS, ROOT
from iconset.render import STYLES, svg


def main():
    data = {}
    for style in STYLES:
        (ROOT / "icons" / style).mkdir(parents=True, exist_ok=True)
    for name, icon in ICONS.items():
        data[name] = {}
        for style in STYLES:
            s = svg(icon, name=name, style=style)
            (ROOT / "icons" / style / f"{name}.svg").write_text(s + "\n")
            data[name][style] = s
    (ROOT / "icons" / "icons.json").write_text(json.dumps(data, indent=1))
    preview = {n: v["two-tone"] for n, v in data.items()}
    page = (ROOT / "preview.template.html").read_text().replace("/*ICONS*/{}", json.dumps(preview))
    (ROOT / "index.html").write_text(page)
    # the website reads its own copy
    (ROOT / "site" / "src" / "data" / "icons.json").write_text((ROOT / "icons" / "icons.json").read_text())
    print(f"built {len(data)} icons in {len(STYLES)} styles")


if __name__ == "__main__":
    main()
