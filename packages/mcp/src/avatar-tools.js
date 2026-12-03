import { PARTS, createAvatar, listStyles } from "firakit/avatars";
import { safely } from "./reply.js";

export function registerAvatarTools(server, z) {
  server.registerTool(
    "list_avatar_styles",
    {
      description: "List the avatar styles. Give a style to see its parts and the choices for each.",
      inputSchema: { style: z.string().max(40).optional() },
    },
    safely(({ style }) => {
      if (!style) return listStyles();
      if (!Object.hasOwn(PARTS, style)) throw new Error(`unknown style. Available: ${listStyles().join(", ")}`);
      return PARTS[style].traits;
    }),
  );

  server.registerTool(
    "create_avatar",
    {
      description: "Create an SVG avatar. The same seed always gives the same face.",
      inputSchema: {
        seed: z.string().min(1).max(200).describe("A name or id"),
        style: z.string().max(40).default("ink"),
        format: z.enum(["svg", "react"]).default("svg"),
        size: z.number().int().min(1).max(4096).default(128),
        background: z.string().max(60).optional().describe('A colour, or "none" (the default) for transparent'),
        traits: z.record(z.string(), z.string()).optional().describe("Parts to fix, from list_avatar_styles"),
      },
    },
    safely(({ seed, style, format, size, background, traits }) => {
      const { svg } = createAvatar(style, { seed, size, background, traits }); // checks the values
      if (format === "svg") return svg;
      const props = { seed, variant: style, size, background, traits };
      const written = Object.entries(props).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}={${JSON.stringify(v)}}`);
      return `// npm install firakit\nimport { Avatar } from "firakit/react/avatar";\n\n<Avatar ${written.join(" ")} />`;
    }),
  );
}
