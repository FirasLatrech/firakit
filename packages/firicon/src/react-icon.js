import { createElement, forwardRef } from "react";
import { toned } from "./safe.js";

const escape = (text) => String(text).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

/** Makes the component for one icon. It uses no hooks, so it also works in Server Components. */
export function createIcon(name, body) {
  const Icon = forwardRef(function Icon({ size = 24, color, tone, title, style, ...rest }, ref) {
    return createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "currentColor",
      "aria-hidden": title || rest["aria-label"] ? undefined : true,
      role: title || rest["aria-label"] ? "img" : undefined,
      ...rest,
      style: color ? { color, ...style } : style,
      ref,
      // the drawing is this package's own markup; only the title comes from the caller, and it is escaped
      dangerouslySetInnerHTML: { __html: (title ? `<title>${escape(title)}</title>` : "") + toned(body, tone) },
    });
  });
  Icon.displayName = name;
  return Icon;
}
