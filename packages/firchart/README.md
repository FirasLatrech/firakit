# firchart

24 kinds of SVG chart from one JSON object. Zero dependencies. Made for people and for AI.
Try them at [firchart.vercel.app](https://firchart.vercel.app).

```bash
npm install firchart
```

## In your framework

**React** and **Next.js** (a server component may import it)

```jsx
import { Chart } from "firchart/react";

<Chart type="bar" data={rows} x="day" onSelect={(reading) => console.log(reading.title)} />
```

**Vue** and **Nuxt**

```vue
<script setup>
import { Chart } from "firchart/vue";
</script>

<template>
  <Chart type="bar" :data="rows" :options="{ x: 'day' }" @select="pick" />
</template>
```

**Svelte** and **SvelteKit**

```svelte
<script>
  import { chart } from "firchart/svelte";
</script>

<div use:chart={{ type: "bar", data: rows, x: "day", onSelect: pick }}></div>
```

With `{@attach fromAction(chart, () => ...)}`, pass `data: $state.snapshot(rows)`, or Svelte will not
notice items pushed into the list.

**Angular**

```ts
import "firchart/element";

@Component({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<fir-chart type="bar" [data]="rows()" [options]="{ x: 'day' }" (fir-select)="pick($event)"></fir-chart>`,
})
```

**Solid**

```jsx
import "firchart/element";

<fir-chart type="bar" prop:data={rows()} prop:options={{ x: "day" }}
  ref={(el) => el.addEventListener("fir-select", pick)} />
```

**Preact**, **Astro** and anything else use the `<fir-chart>` element. In Preact and Astro, `import
"firchart/element"`. In plain HTML, one script tag is enough:

```html
<script type="module" src="https://unpkg.com/firchart"></script>
<fir-chart type="bar" data="Mon: 4, Tue: 7, Wed: 5"></fir-chart>
```

**No framework**

```js
import { mountChart, createChart } from "firchart";

mountChart(element, "donut", { data: { Pro: 46, Team: 28 } }); // live, with tooltips
createChart("bar", { data: [4, 7, 2] }).svg;                    // a string, on a server too
```

**Command line**

```bash
echo '{"type":"gauge","data":{"Score":72}}' | npx firchart > score.svg
```

### The element

| | |
|---|---|
| `type`, `data`, `options`, `spec` | Attributes (text) or properties (objects) |
| `fir-select` | Sent on a click, tap or Enter, with `detail.reading` and `detail.point` |

In Angular, Solid and other places that compare by reference, give `data` a new list to redraw.

Tried in React 18 and 19, Next.js, Vue, Nuxt, Svelte 5, SvelteKit, Angular 22, Solid 1 and 2,
Preact, Astro, webpack, Vite and plain HTML. It draws into the DOM, so React Native is not supported.
The package is ES modules only.

## Data

Numbers (`[4, 7, 2]`), names with values (`{ Mon: 4 }`) or rows (`[{ month: "Jan", sales: 4 }]`).
`parseData(text)` reads text too, as does `data="..."` on the element: JSON, `4, 7, 2`, `Mon: 4, Tue: 7` (or
one on each line) and a table pasted from a spreadsheet. `$1,200`, `45%` and `4,5` are read as numbers.

## Charts from AI

A chart is one JSON object, so any assistant can write one. Give it the guide, [`llms.txt`](llms.txt)
(`npx firchart --guide`), then ask for what you want. Draw the answer as it comes:

```js
import { chartFromSpec } from "firchart";

chartFromSpec(answer).svg; // code fences and words around the JSON are fine
```

Every option is checked, and a mistake says what to change (`unknown option "colour". Did you mean
"colors"?`), so send the message back and the assistant corrects itself. For structured output there
is a JSON Schema, `firchart/schema.json`. Assistants that speak MCP can use
[`firakit-mcp`](https://www.npmjs.com/package/firakit-mcp).

## Chart types

`line` `area` `combo` `candlestick` `bar` `rank` `bullet` `progress` `dumbbell` `waterfall` `funnel`
`donut` `ring` `split` `treemap` `rose` `sankey` `scatter` `histogram` `boxplot` `heat` `calendar`
`radar` `gauge`

The data each one takes, and every option, is in [`llms.txt`](llms.txt).

## License

MIT with the Commons Clause, in `LICENSE`.
