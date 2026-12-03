import { Fragment } from "react";

/** Light syntax colouring: strings in blue, keywords stronger, tags softer. */
export function Highlight({ code }: { code: string }) {
  const parts = code.split(/("[^"]*"|\b(?:import|export|from|function|return|type|template)\b|<\/?[\w-]+|\/?>)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (!p) return null;
        if (p.startsWith('"')) return <span key={i} className="text-code">{p}</span>;
        if (/^(import|export|from|function|return|type|template)$/.test(p)) return <span key={i} className="text-ink">{p}</span>;
        if (/^<\/?[\w-]+$|^\/?>$/.test(p)) return <span key={i} className="text-ink/45">{p}</span>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
