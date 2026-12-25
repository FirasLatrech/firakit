import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { chartFromSpec } from "firchart";
import { safely } from "./reply.js";

const guide = () => readFileSync(createRequire(import.meta.url).resolve("firchart/llms.txt"), "utf8");

export function registerChartTools(server, z) {
  server.registerTool(
    "chart_guide",
    { description: "How to write a chart spec: the chart types, the data each takes, and the options. Read it before create_chart.", inputSchema: {} },
    safely(guide),
  );

  server.registerTool(
    "create_chart",
    {
      description: 'Create an SVG chart from a spec such as {"type":"bar","data":{"Mon":4,"Tue":7}}. 24 types; see chart_guide.',
      inputSchema: { spec: z.record(z.string(), z.unknown()).describe('The chart: "type", "data" and any options') },
    },
    safely(({ spec }) => chartFromSpec(spec).svg),
  );
}
