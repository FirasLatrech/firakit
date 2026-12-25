import { sized } from "@/data/icons";

export type Lang = "svg" | "react" | "vue" | "svelte" | "css";
export const LANGS: Lang[] = ["svg", "react", "vue", "svelte", "css"];
export const EXT: Record<Lang, string> = { svg: "svg", react: "tsx", vue: "vue", svelte: "svelte", css: "css" };

export type Opts = { size: number; tone: number; colour: string };

/** Where React code comes from: the published package, or one file you keep yourself. */
export type Source = "package" | "file";
export const INSTALL = "npm install firicon";

/** Using the icon from the firicon package. Only the props that differ from its defaults are written. */
export function usageOf(name: string, { size, tone, colour }: Opts) {
  const props = [
    size !== 24 && `size={${size}}`,
    colour !== "currentColor" && `color="${colour}"`,
    tone !== 0.4 && `tone={${tone}}`,
  ].filter(Boolean);
  const tag = [pascal(name), ...props].join(" ");
  return `import { ${pascal(name)} } from "firicon/react";\n\nexport function Example() {\n  return <${tag} />;\n}\n`;
}

/** The icon's SVG with the chosen size, body tone and colour. */
export const svgOf = (name: string, { size, tone, colour }: Opts) => sized(name, size, tone).replaceAll("currentColor", colour);

export function pascal(name: string) {
  return name.replace(/(^|-)(\w)/g, (_, __, c: string) => c.toUpperCase()) + "Icon";
}

/** One tag per line, indented by depth. */
function pretty(svg: string, indent: string, extra = "") {
  const tags = svg.match(/<[^>]+>/g) ?? [];
  let depth = 0;
  return tags
    .map((t, i) => {
      if (t.startsWith("</")) depth--;
      const tag = i === 0 && extra ? t.replace(/>$/, ` ${extra}>`) : t;
      const line = indent + "  ".repeat(Math.max(depth, 0)) + tag;
      if (!t.startsWith("</") && !t.endsWith("/>")) depth++;
      return line;
    })
    .join("\n");
}

const jsx = (s: string) =>
  s.replace(/stroke-width=/g, "strokeWidth=").replace(/stroke-linecap=/g, "strokeLinecap=").replace(/stroke-linejoin=/g, "strokeLinejoin=");

export function codeOf(name: string, lang: Lang, o: Opts, source: Source = "file") {
  if (lang === "react" && source === "package") return usageOf(name, o);
  return codeFrom(svgOf(name, o), name, lang);
}

/** Any SVG string as code to paste, also one that is not in the set. */
export function codeFrom(svg: string, name: string, lang: Lang) {
  switch (lang) {
    case "svg":
      return pretty(svg, "");
    case "react":
      return `import type { SVGProps } from "react";\n\nexport function ${pascal(name)}(props: SVGProps<SVGSVGElement>) {\n  return (\n${pretty(jsx(svg), "    ", "{...props}")}\n  );\n}\n`;
    case "vue":
      return `<template>\n${pretty(svg, "  ")}\n</template>\n`;
    case "svelte":
      return `${pretty(svg, "", "{...$$props}")}\n`;
    case "css": {
      const [, size] = /width="(\d+)"/.exec(svg)!;
      const [, colour] = /^<svg[^>]* fill="([^"]+)"/.exec(svg)!;
      const url = `url("data:image/svg+xml,${encodeURIComponent(svg.replaceAll(colour, "#000"))}")`;
      return `.icon-${name} {\n  display: inline-block;\n  width: ${size}px;\n  height: ${size}px;\n  background-color: ${colour};\n  -webkit-mask: ${url} center / contain no-repeat;\n  mask: ${url} center / contain no-repeat;\n}\n`;
    }
  }
}
