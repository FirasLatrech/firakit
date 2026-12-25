# Contributing

Thank you for helping. By contributing you agree that your work is released under the project's
[license](LICENSE).

## Before you open a pull request

For firicon:

```bash
cd firicon && python3 build.py
```

```bash
cd firicon/site && npm run check && npm run build
```

Commit the files that `build.py` rewrites (`firicon/icons/` and `firicon/site/src/data/icons.json`).

For firavatar:

```bash
cd firavatar && npm test
```

For firchart:

```bash
cd firchart && npm test
```

`packages/firchart` builds the npm package from the same source (`cd packages && npm test`). After
adding a chart type or an option, add it to `llms.txt` and run `npm run schema`.

For the packages:

```bash
cd packages && npm test
```

## Rules for all of it

- No file of hand-written code is longer than 150 lines. Split by responsibility.
- Draw original artwork. Do not copy or trace another icon set, illustration, character or brand logo.
- Check both the light and the dark theme, and a narrow screen.

## Adding icons

1. Draw them in the next numbered file in `firicon/iconset/batches/` (for example `batch_16.py`) and
   list it at the end of `firicon/iconset/batches/__init__.py`. The order there is the order of the set.
2. Add each name to one category in `firicon/site/src/data/categories/`.
3. Optionally add other words people might search for in `firicon/site/src/data/aliases/`.
4. Build, then look at every new icon large and small. If one sits off centre, add a nudge for it
   in `firicon/icons/shift.json`.

### Drawing rules

- 24 x 24 grid; keep the artwork between 3 and 21.
- The body is a solid, softly rounded shape at 40% opacity, with no outline.
- Details go on top at full strength: solid shapes or 2px round lines.
- One colour only (`currentColor`).
- Corner radius follows the shape's short side: 3 (11 or more), 2 (6 or more), 1.5 (smaller).
  The `rr()` helper in `iconset/shapes.py` does this for you.

## Changing the firicon website

- The interface uses icons from this set. The exceptions are the Firicon logo and the GitHub mark.
- Read `firicon/site/AGENTS.md`: this Next.js version has its own guides in `node_modules/next/dist/docs/`.
