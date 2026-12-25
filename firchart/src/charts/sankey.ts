/* What flows from where to where: rows of { from, to, value }. The wider the band, the more. */
import type { Context } from "../engine/context.js";
import { some } from "../engine/describe.js";
import { type Link, layout } from "../engine/flow.js";
import { header } from "../engine/header.js";
import { isNumber, rowsOf } from "../engine/table.js";
import { fit, spread } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";

const BOX = 10;
const STEPS = 24;

export function sankey(c: Context): Scene {
  const { rows, columns } = rowsOf(c.data);
  if (rows.length && !["from", "to", "value"].every((k) => columns.includes(k))) throw new Error("a sankey chart needs the columns from, to and value");
  const links: Link[] = rows.flatMap((r) => (isNumber(r.value) && r.value > 0 && String(r.from) !== String(r.to) ? [{ from: String(r.from), to: String(r.to), value: r.value }] : []));
  const top = header(c, [], false);
  const flow = layout(links, top.bottom + 2, c.height - top.bottom - 4);
  const x = (depth: number) => (flow.last ? (depth / flow.last) * (c.width - BOX) : 0);
  const order = [...flow.columns.flat()];
  const colour = (name: string) => c.colour(order.findIndex((n) => n.name === name));

  // bands leave a box in the order they arrive, so they do not twist around each other
  const used = { from: new Map<string, number>(), to: new Map<string, number>() };
  const offset = new Map<Link, { a: number; b: number }>(links.map((l) => [l, { a: 0, b: 0 }]));
  for (const [end, other, key] of [["from", "to", "a"], ["to", "from", "b"]] as const) {
    for (const l of [...links].sort((p, q) => flow.byName.get(p[other])!.y - flow.byName.get(q[other])!.y)) {
      const at = used[end].get(l[end]) ?? 0;
      offset.get(l)![key] = flow.byName.get(l[end])!.y + at;
      used[end].set(l[end], at + l.value * flow.unit);
    }
  }

  const bands = links.map((l, i): Mark => {
    const [from, to] = [flow.byName.get(l.from)!, flow.byName.get(l.to)!];
    const [x0, x1] = [x(from.depth) + BOX, x(to.depth)];
    const { a, b } = offset.get(l)!;
    const steps = Array.from({ length: STEPS }, (_, n) => n / (STEPS - 1));
    const ys = steps.map((s) => a + (b - a) * s * s * (3 - 2 * s)); // level where it leaves and where it lands
    return { kind: "area", key: `flow:${l.from}>${l.to}:${i}`, xs: steps.map((s) => x0 + (x1 - x0) * s), ys, base: ys.map((y) => y + l.value * flow.unit), curve: "straight", fill: colour(l.from), opacity: 0.32, item: i, from: { opacity: 0 }, order: from.depth / (flow.last || 1) };
  });
  const boxes = order.map((n, i): Mark => ({ kind: "rect", key: `box:${n.name}`, x: x(n.depth), y: n.y, w: BOX, h: Math.max(1.5, n.h), r: [3, 3, 3, 3], fill: colour(n.name), item: links.length + i, from: { opacity: 0 }, order: n.depth / (flow.last || 1) }));
  const room = c.width / (flow.last + 1) - BOX - 10;
  const names = c.axes === false ? [] : flow.columns.flatMap((col) => {
    const places = spread(col.map((n) => n.y + n.h / 2), 14, top.bottom + 6, c.height - 6);
    return col.map((n, i): Mark => {
      const end = n.depth === flow.last && flow.last > 0;
      return c.text(`box-name:${n.name}`, end ? x(n.depth) - 7 : x(n.depth) + BOX + 7, places[i], fit(n.name, 12, room), { anchor: end ? "end" : "start", opacity: 0.95, item: links.length + order.indexOf(n) });
    });
  });

  const about = links.length ? `${some([...links].sort((a, b) => b.value - a.value).map((l) => `${l.from} to ${l.to} ${c.numbers.full(l.value)}`))}.` : "";

  return {
    pick: "mark",
    about,
    marks: [...top.marks, ...bands, ...boxes, ...names],
    points: [
      ...links.map((l) => ({ x: (x(flow.byName.get(l.from)!.depth) + x(flow.byName.get(l.to)!.depth) + BOX) / 2, y: (offset.get(l)!.a + offset.get(l)!.b + l.value * flow.unit) / 2 })),
      ...order.map((n) => ({ x: x(n.depth) + BOX / 2, y: n.y })),
    ],
    read: (i) => {
      if (i < links.length) {
        const l = links[i];
        const share = new Intl.NumberFormat(c.locale, { style: "percent", maximumFractionDigits: 1 }).format(l.value / flow.byName.get(l.from)!.value);
        return { title: `${l.from} → ${l.to}`, rows: [{ name: "value", value: c.numbers.full(l.value), color: colour(l.from) }, { name: `of ${l.from}`, value: share }] };
      }
      const n = order[i - links.length];
      return { title: n.name, rows: [{ name: "total", value: c.numbers.full(n.value), color: colour(n.name) }] };
    },
  };
}
