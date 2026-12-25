# Firakit

Small design kits that share one friendly look.

| Project | What it is | Try it |
|---|---|---|
| [**Firicon**](firicon) | Two-tone SVG icons on one 24px grid, with a website to search, recolour and copy them | [firicon.vercel.app](https://firicon.vercel.app) |
| [**Firavatar**](firavatar) | SVG avatars that stay the same for the same name, with a playground to edit and copy them | [firavatar.vercel.app](https://firavatar.vercel.app) |
| [**Firchart**](firchart) | 24 kinds of SVG chart from one JSON object, for people and AI, with a playground | [firchart.vercel.app](https://firchart.vercel.app) |

![A few Firicon icons](docs/icons.svg)

New: [watch the Firchart launch film](https://x.com/Firas_Latrech/status/2136448323842453992) (22 seconds, with sound).

## In your app

Install what you need: `firicon` for icons, `firavatar` for avatars, `firchart` for charts.

```bash
npm install firicon firavatar firchart
```

```tsx
import { BellIcon } from "firicon/react";
import { Avatar } from "firavatar/react";
import { Chart } from "firchart/react";

<BellIcon size={32} color="tomato" />
<Avatar seed="Sam" variant="candy" size={96} />
<Chart type="bar" data={{ Mon: 4, Tue: 7, Wed: 5 }} />
```

For AI assistants, add the MCP server (this line is for Claude Code; see its README for others):

```bash
claude mcp add firakit -- npx -y firakit-mcp
```

| Package | What it gives you |
|---|---|
| [`firicon`](packages/firicon) ([npm](https://www.npmjs.com/package/firicon)) | Every icon as a React component or SVG string |
| [`firavatar`](packages/firavatar) ([npm](https://www.npmjs.com/package/firavatar)) | The avatars, with an `<Avatar>` component |
| [`firchart`](packages/firchart) ([npm](https://www.npmjs.com/package/firchart)) | 24 kinds of chart: functions, a `<fir-chart>` element, wrappers for React, Vue and Svelte, and a command line |
| [`firakit`](packages/firakit) ([npm](https://www.npmjs.com/package/firakit)) | `firicon` and `firavatar` in one install |
| [`firakit-mcp`](packages/mcp) ([npm](https://www.npmjs.com/package/firakit-mcp)) | An MCP server, so AI assistants can find icons, make avatars and draw charts |

The packages are ES modules: use `import`. `require()` also works on Node 20.19, 22.12 and newer.
To work on them: `cd packages && npm install && npm test`.

## Quick start

Icons: take any file from [`firicon/icons/two-tone/`](firicon/icons/two-tone), or run the website:

```bash
cd firicon/site && npm install && npm run dev
```

Avatars:

```bash
cd firavatar && npm install && npm run playground
```

Charts:

```bash
cd firchart && npm install && npm run playground
```

## Contributing

See [CONTRIBUTING](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md).
Security problems: [SECURITY](SECURITY.md).

## License

[MIT with the Commons Clause](LICENSE). In short: you may use, change and share Firakit, including
inside commercial products, but you may not sell Firakit itself, for example as an icon or avatar
pack, or as a paid service built mainly on it. The license text is what counts.

Because of that restriction the project is *source-available* rather than open source in the
[OSI](https://opensource.org/osd) sense.
