# firchart

24 kinds of SVG chart from one JSON object. Zero dependencies. Made for people and for AI.
Try them at [firchart.vercel.app](https://firchart.vercel.app).

```bash
npm install firchart
```

## Pick your way

**HTML, no JavaScript**

```html
<script type="module" src="https://unpkg.com/firchart"></script>
<fir-chart type="bar" data="Mon: 4, Tue: 7, Wed: 5"></fir-chart>
```

**React**

```jsx
import { Chart } from "firchart/react";

<Chart type="line" data={rows} x="month" y={["sales", "costs"]} />
```

**JavaScript**

```js
import { mountChart, createChart } from "firchart";

mountChart(element, "donut", { data: { Pro: 46, Team: 28 } }); // live, with tooltips
createChart("bar", { data: [4, 7, 2] }).svg;                    // a string, on a server too
```

**Command line**

```bash
echo '{"type":"gauge","data":{"Score":72}}' | npx firchart > score.svg
```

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
