# Firicon website

A static Next.js site for browsing the icons. See the [firicon README](../README.md).

- Search, or pick a family or a category. Shuffle deals the icons in another order.
- "copy as" sets what a tile copies: SVG, React, Vue, Svelte or CSS.
- "create with AI" lists the icons the set already has for what you describe, or copies a prompt with the drawing rules.
  Paste the answer to see it beside the set. It is rebuilt from plain shapes, so nothing else in it reaches the page.

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Static export to `out/` |
| `npm run icons` | Rebuild the icons and this site's copy of them |
| `npm run check` | Types, lint and project rules |

The GitHub button reads the repository named in `REPO` in `src/components/header/GitHubPill.tsx`.
Set `NEXT_PUBLIC_FIRAVATAR_URL` to the address where firavatar is served.
