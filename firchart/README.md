# firchart

SVG charts drawn by our own engine. Zero dependencies. Part of [Firakit](../README.md).
Try them at [firchart.vercel.app](https://firchart.vercel.app), or [watch the 22-second film](https://x.com/Firas_Latrech/status/2136448323842453992).

```sh
npm install firchart
```

This folder is the engine and the playground. To work on them:

```sh
npm install
npm run playground   # http://localhost:4322/playground/
npm test             # builds, then checks the math
```

## Three ways to use it

A tag, with no JavaScript to write:

```html
<script type="module" src="https://unpkg.com/firchart"></script>
<fir-chart type="bar" data="Mon: 4, Tue: 7, Wed: 5"></fir-chart>
```

A live chart, which fits its box, animates between data and answers the pointer and keyboard:

```js
import { mountChart } from "firchart";

const chart = mountChart(element, "line", { data: rows, x: "month", y: ["sales", "costs"] });
chart.update({ data: newRows });
```

A string of SVG, on a server or anywhere else:

```js
import { createChart } from "firchart";

createChart("donut", { data: { Pro: 46, Team: 28 } }).svg;
```

## Charts from AI

A chart is one JSON object, so any assistant can write one:

```js
import { chartFromSpec } from "firchart";

chartFromSpec('{ "type": "bar", "data": { "Mon": 4, "Tue": 7 } }').svg;
```

- [`llms.txt`](llms.txt) is the guide to give an assistant: every type with an example. The tests draw
  each example, so it cannot go stale.
- [`schema.json`](schema.json) is the same spec as a JSON Schema. `npm run schema` rewrites it.
- `readSpec` checks every option and says what to correct, so an assistant can fix its own mistakes.
- In the playground, "create with AI" copies the prompt and draws the pasted answer. No key needed.
- [`firakit-mcp`](../packages/mcp) gives MCP assistants `chart_guide` and `create_chart`.

The npm package, with the command line and the React, Vue and Svelte wrappers, is built in
[`packages/firchart`](../packages/firchart).

## Chart types

`line` `area` `bar` `donut` `ring` `radar` `scatter` `heat` `rank` `progress` `split`
`funnel` `waterfall` `treemap` `candlestick` `histogram` `combo` `gauge` `calendar` `sankey`
`dumbbell` `boxplot` `bullet` `rose`

Most take any of the data below. These need a shape of their own:

| Type | Data |
|---|---|
| `candlestick` | rows with `open`, `high`, `low`, `close` |
| `sankey` | rows with `from`, `to`, `value`; a flow cannot lead back to itself |
| `calendar` | a column of dates and a number |
| `dumbbell` | two columns of numbers |
| `bullet` | a column of numbers, with an optional `target` column |

`registerChart(name, draw)` adds your own: a function from checked options to a list of shapes.

## Data

Numbers (`[4, 7, 2]`), names with values (`{ Mon: 4 }`) or rows (`[{ month: "Jan", sales: 4 }]`).
`parseData(text)` also reads JSON, `4, 7, 2`, `Mon: 4, Tue: 7` (or one on each line) and a table pasted from a
spreadsheet. `$1,200`, `45%` and `4,5` are read as numbers; use `prefix` and `suffix` to show the sign.
ISO dates such as `2026-01-31` get a time axis, read in UTC.

## Customise

| Option | What it does |
|---|---|
| `colors`, `negative`, `ink`, `paper`, `callout`, `onColors` | Every colour; hex, names, `rgb()` or `var(--name)` |
| `width`, `height`, `radius`, `thickness` | Sizes |
| `prefix`, `suffix`, `format`, `locale` | How numbers are written |
| `curve`, `stacked`, `horizontal`, `labels`, `legend`, `axes` | Style |
| `goal`, `marker`, `highlight`, `track` | Point something out |
| `lines` | `combo`: which columns are lines over the bars (the last one by default) |
| `hidden`, `min`, `max`, `bins`, `hole`, `center` | Content |
| `title`, `summary`, `font` | Words; `summary` is what a screen reader hears, written from the data by default |

`src/types.ts` describes each one.

In a live chart, click a legend entry (or press 1 to 9) to hide a series, use the arrow keys to move
through values, and pass `onSelect` to react to a click or Enter.

## What the engine promises

`test/` holds it to these:

- Smooth lines never go higher or lower than the two points they join.
- Bar, slice and treemap sizes are proportional to their values.
- Every value is counted in exactly one histogram bin.
- Long series are thinned without losing a peak or a dip.
- 150,000 rows draw without a crash, and text on a colour is the one with more contrast.
- Text from your data cannot become markup.
- The `contrast` palette stays readable for red- and green-blind readers. The default `ocean` palette
  is chosen for looks and does not make that promise.

## License

[MIT with the Commons Clause](../LICENSE), the same as the rest of Firakit.
