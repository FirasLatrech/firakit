// The three product marks, in the set's own two-tone style: a back shape at 45%, a front shape, and a face on each.
type Drawing = { back: string; front: string; lines: string; laugh: string; pen: number };

export const MARKS: Record<"firicon" | "firavatar" | "firchart", Drawing> = {
  firicon: {
    back: "M11.072 6.637A6.2 6.2 0 1 1 15.027 16.523A2.6 2.6 0 0 0 12.618 17.431A6 6 0 1 1 8.702 7.641A2.6 2.6 0 0 0 11.072 6.637Z",
    front: "M9.8 10.4a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0-12.4 0Z",
    lines: "M13.4 9.5q1-1.3 2 0M16.6 9.5q1-1.3 2 0M4.9 14h1.4M8.3 14h1.4M6.1 16.2q1.1.8 2.2 0",
    laugh: "M14.3 11.8h3.4a1.7 1.7 0 0 1-3.4 0Z",
    pen: 1.15,
  },
  firavatar: {
    back: "M3.5 22a8.5 7.5 0 0 1 17 0Z",
    front: "M4.4 9.8a7.6 7.6 0 1 0 15.2 0a7.6 7.6 0 1 0-15.2 0Z",
    lines: "M8.4 8.6q1.2-1.6 2.4 0M13.2 8.6q1.2-1.6 2.4 0",
    laugh: "M9.9 11.6h4.2a2.1 2.1 0 0 1-4.2 0Z",
    pen: 1.15,
  },
  firchart: {
    back: "M1.8 15.5a3 3 0 0 1 6 0V18.8a3 3 0 0 1-6 0ZM9 11a3 3 0 0 1 6 0V18.8a3 3 0 0 1-6 0ZM7.8 16.6Q8.4 17.6 9 16.6V19.4Q8.4 18.4 7.8 19.4ZM15 16.6Q15.6 17.6 16.2 16.6V19.4Q15.6 18.4 15 19.4Z",
    front: "M16.2 5.2a3 3 0 0 1 6 0V18.8a3 3 0 0 1-6 0Z",
    lines: "M17.3 6.2q.75-1.1 1.5 0M19.6 6.2q.75-1.1 1.5 0M3.1 15.8h1.1M5.4 15.8h1.1M3.9 17.6q.9.7 1.8 0M10.3 11.4h1.1M12.6 11.4h1.1M11.1 13.2q.9.7 1.8 0",
    laugh: "M17.9 8.3h2.6a1.3 1.3 0 0 1-2.6 0Z",
    pen: 1.15,
  },
};

/** A mark in the text colour. The faces are cut out in `face`, the colour behind it. */
export function Mark({ of, face, className }: { of: keyof typeof MARKS; face: string; className?: string }) {
  const m = MARKS[of];
  return (
    <svg viewBox="1.8 1.7 20.6 20.6" fill="currentColor" aria-hidden="true" className={className}>
      <path d={m.back} opacity=".45" />
      <path d={m.front} />
      <path d={m.lines} fill="none" stroke={face} strokeWidth={m.pen} strokeLinecap="round" strokeLinejoin="round" />
      <path d={m.laugh} fill={face} />
    </svg>
  );
}
