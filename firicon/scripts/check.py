"""Project rules that a type checker cannot see. Run from anywhere: python3 scripts/check.py"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "site" / "src"
LIMIT = 150
CODE = {".py", ".ts", ".tsx", ".js", ".mjs", ".css"}
SKIP = {"node_modules", ".next", "out", ".git", "__pycache__"}
problems = []


def code_files():
    for root in (ROOT, ROOT.parent / "firavatar", ROOT.parent / "packages"):
        for path in root.rglob("*"):
            if path.is_file() and path.suffix in CODE and not (SKIP | {"dist"}) & set(path.relative_to(root).parts):
                yield path


for path in code_files():
    lines = len(path.read_text().splitlines())
    if lines > LIMIT:
        problems.append(f"{path.relative_to(ROOT.parent)}: {lines} lines (limit {LIMIT})")

names = list(json.loads((ROOT / "icons" / "icons.json").read_text()))
if (SRC / "data" / "icons.json").read_text() != (ROOT / "icons" / "icons.json").read_text():
    problems.append("site/src/data/icons.json is out of date: run python3 build.py")
drawn = {p.stem for p in (ROOT / "icons" / "two-tone").glob("*.svg")}
for extra in sorted(drawn - set(names)):
    problems.append(f"icons/two-tone/{extra}.svg has no drawing any more: delete it")

listed = []
for path in sorted((SRC / "data" / "categories").glob("members-*.ts")):
    for words in re.findall(r"\w+: `([^`]*)`", path.read_text()):
        listed += words.split()
for name in sorted(set(names) - set(listed)):
    problems.append(f"icon '{name}' is in no category list (site/src/data/categories)")
for name in sorted(set(listed) - set(names)):
    problems.append(f"category lists name an unknown icon '{name}'")
for name in sorted({n for n in listed if listed.count(n) > 1}):
    problems.append(f"icon '{name}' is listed in two categories")

# every icon the interface asks for by name must exist
for path in [*SRC.rglob("*.tsx"), *SRC.rglob("*.ts")]:
    text = path.read_text()
    asked = re.findall(r'<Icon name="([a-z0-9-]+)"', text) + re.findall(r'\bicon[:=] ?"([a-z0-9-]+)"', text)
    asked += re.findall(r'on(?:Prev|Next), "([a-z0-9-]+)"', text)
    for table in re.findall(r"CAT_ICON[^=]*= \{(.*?)\};", text, re.S):
        asked += re.findall(r': "([a-z0-9-]+)"', table)
    for name in sorted(set(asked) - set(names)):
        problems.append(f"{path.relative_to(ROOT)}: no icon called '{name}'")

for problem in problems:
    print(problem)
print(f"checked {len(names)} icons: {len(problems)} problem(s)")
sys.exit(1 if problems else 0)
