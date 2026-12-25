/* How a total came to be: each bar starts where the one before ended, and the last one is the sum. */
import { FONT, type Context } from "../engine/context.js";
import { frame, under } from "../engine/frame.js";
import { header } from "../engine/header.js";
import { tableOf } from "../engine/table.js";
import { measure } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";

export function waterfall(c: Context): Scene {
  const t = tableOf(c);
  const changes = t.series[0]?.values ?? [];
  let running = 0;
  const steps = t.at.flatMap((_, i) => {
    const v = changes[i];
    if (v === null || v === undefined) return [];
    const from = running;
    running += v;
    return [{ id: t.ids[i], name: t.names[i], from, to: running, change: v }];
  });
  const all = steps.length ? [...steps, { id: "=total", name: "Total", from: 0, to: running, change: running }] : [];
  const top = header(c, [], false);
  const f = frame(c, { values: all.flatMap((s) => [s.from, s.to]), zero: true, top: top.bottom + 12 });
  const band = f.plot.w / Math.max(1, all.length);
  const thick = Math.max(1, Math.min(c.thickness ?? 40, band * 0.66));
  const middle = (i: number) => f.plot.x + band * (i + 0.5);
  const colour = (i: number) => (i === all.length - 1 ? c.colour(2) : all[i].change < 0 ? (c.negative ?? c.colour(1)) : c.colour(0));
  const signed = (i: number) => `${i < all.length - 1 && all[i].change > 0 ? "+" : ""}${c.numbers.full(all[i].change)}`;

  const marks = all.flatMap((s, i): Mark[] => {
    const [a, b] = [f.at(s.from), f.at(s.to)];
    const h = Math.max(1.5, Math.abs(b - a));
    const bar: Mark = { kind: "rect", key: `bar:${s.id}`, x: middle(i) - thick / 2, y: Math.min(a, b), w: thick, h, r: [3, 3, 3, 3], fill: colour(i), item: i, order: i / all.length, from: { y: a, h: 0 } };
    const link: Mark[] = i < all.length - 1 ? [{ kind: "line", key: `link:${s.id}`, xs: [middle(i) + thick / 2, middle(i + 1) - thick / 2], ys: [b, b], stroke: c.ink, width: 1, dash: 2, opacity: 0.35 }] : [];
    const text = c.labels && measure(signed(i), FONT) <= band ? [c.text(`label:${s.id}`, middle(i), Math.min(a, b) - 9, signed(i), { anchor: "middle", item: i, opacity: 0.9 })] : [];
    return [...link, bar, ...text];
  });

  return {
    pick: "x",
    marks: [...top.marks, ...f.marks, ...under(c, f.plot, all.map((s, i) => ({ key: s.id, x: middle(i), text: s.name })), band), ...marks],
    points: all.map((s, i) => ({ x: middle(i), y: Math.min(f.at(s.from), f.at(s.to)) })),
    read: (i) => ({
      title: all[i].name,
      rows: [
        { name: i === all.length - 1 ? "total" : "change", value: signed(i), color: colour(i) },
        ...(i < all.length - 1 ? [{ name: "after", value: c.numbers.full(all[i].to) }] : []),
      ],
    }),
  };
}
