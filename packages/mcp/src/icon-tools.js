import { categoryNames, categoryOf, componentName, hasIcon, iconNames, iconSvg, searchIcons } from "firakit/icons";
import { safely } from "./reply.js";

export function registerIconTools(server, z) {
  server.registerTool(
    "search_icons",
    {
      description: `Search the ${iconNames.length} Firicon two-tone icons by name or meaning. Returns icon names to pass to get_icon. Categories: ${categoryNames.join(", ")}.`,
      inputSchema: {
        query: z.string().max(80).describe('What the icon should show, such as "bell" or "delete". Empty lists a whole category.'),
        category: z.string().max(40).optional(),
        limit: z.number().int().min(1).max(100).default(20),
      },
    },
    safely(({ query, category, limit }) => {
      const found = searchIcons(query, { category, limit });
      return found.length
        ? found.map((name) => ({ name, category: categoryOf(name), reactComponent: componentName(name) }))
        : "No icon matches. Try a shorter or more general word.";
    }),
  );

  server.registerTool(
    "get_icon",
    {
      description: "Get one Firicon icon, as SVG markup or as React code that uses the firakit package.",
      inputSchema: {
        name: z.string().max(60).describe("An icon name from search_icons"),
        format: z.enum(["svg", "react"]).default("svg"),
        size: z.number().int().min(1).max(4096).default(24),
        color: z.string().max(60).default("currentColor"),
        tone: z.number().min(0).max(1).optional().describe("Strength of the soft body, 0.4 by default"),
      },
    },
    safely(({ name, format, size, color, tone }) => {
      const svg = iconSvg(name, { size, color, tone }); // checks every value, also for the react format
      if (format === "svg") return svg;
      if (!hasIcon(name)) throw new Error(`no icon called ${name}`);
      const component = componentName(name);
      const props = [`size={${size}}`, color === "currentColor" ? "" : `color="${color}"`, tone === undefined ? "" : `tone={${tone}}`];
      return `// npm install firakit\nimport { ${component} } from "firakit/react";\n\n<${component} ${props.filter(Boolean).join(" ")} />`;
    }),
  );
}
