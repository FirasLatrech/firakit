# Firicon

Two-tone SVG icons on one 24px grid, with a website to search them, recolour them and copy them as
SVG, React, Vue, Svelte or CSS.

Every icon has a soft body at 40% opacity and solid details, in a single colour (`currentColor`),
so it follows the text around it.

## Use the icons

Take any file from [`icons/two-tone/`](icons/two-tone), or run the website, pick an icon and copy it.

## Run the website

You need Python 3.9 or newer and Node.js 20.9 or newer. From this folder:

```bash
cd site
npm install
npm run dev
```

It opens on http://localhost:3000. `npm run build` writes a static copy to `site/out/`.

## Layout

| Path | What is there |
|---|---|
| `iconset/batches/` | The drawings, a few dozen per file |
| `iconset/render.py` | Turns a drawing into SVG |
| `build.py` | Writes `icons/` and the website's copy of the data |
| `site/src/components/` | The website: header, search, sidebar, grid, dialog, "create with AI", colour picker |
| `site/src/lib/` | Hooks and small helpers |
| `site/src/data/` | Category lists, search words and the generated icon data |
| `scripts/check.py` | Project rules: file length, categories, icon names, data in sync |

See [CONTRIBUTING](../CONTRIBUTING.md) to add icons, and [ROADMAP](ROADMAP.md) for what is still to be drawn.
