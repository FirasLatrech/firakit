import { sized } from "@/data/icons";

export type Lang = "svg" | "react" | "vue" | "svelte" | "css";
export const LANGS: Lang[] = ["svg", "react", "vue", "svelte", "css"];
export const EXT: Record<Lang, string> = { svg: "svg", react: "tsx", vue: "vue", svelte: "svelte", css: "css" };

export type Opts = { size: number; tone: number; colour: string };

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

export function codeOf(name: string, lang: Lang, o: Opts) {
  const svg = svgOf(name, o);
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
      const mask = svgOf(name, { ...o, colour: "#000" });
      const url = `url("data:image/svg+xml,${encodeURIComponent(mask)}")`;
      return `.icon-${name} {\n  display: inline-block;\n  width: ${o.size}px;\n  height: ${o.size}px;\n  background-color: currentColor;\n  -webkit-mask: ${url} center / contain no-repeat;\n  mask: ${url} center / contain no-repeat;\n}\n`;
    }
  }
}
