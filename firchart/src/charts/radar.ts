/* Several scores of the same thing, around a circle. */
import { FONT, type Context, point } from "../engine/context.js";
import { header } from "../engine/header.js";
import { place, scale } from "../engine/scale.js";
import { tableOf, valuesOf } from "../engine/table.js";
import { fit, measure } from "../engine/text.js";
import type { Mark, Scene } from "../types.js";

export function radar(c: Context): Scene {
  const t = tableOf(c);
  const n = t.at.length;
  if (n < 3) throw new Error("a radar chart needs at least 3 rows, one for each corner");
  const bare = c.axes === false;
  const top = header(c, t.series.map((s) => s.name), c.legend ?? (t.series.length > 1 && !bare), t.series.map((s) => s.off));
  const h = c.height - top.bottom;
  const side = bare ? 4 : Math.min(c.width * 0.26, Math.max(...t.names.map((name) => measure(name, FONT))) + 14);
  const radius = Math.max(8, Math.min(c.width / 2 - side, h / 2 - (bare ? 4 : 24)));
  const [x, y] = [c.width / 2, top.bottom + h / 2];
  const s = scale(valuesOf(t), 4, { zero: true, min: c.min, max: c.max });
  const far = place(s, 0, radius);
  const angle = (i: number) => (i / n) * 2 * Math.PI;
  const px = (i: number, r: number) => x + r * Math.sin(angle(i));
  const py = (i: number, r: number) => y - r * Math.cos(angle(i));
  const corners = (r: number) => ({ xs: t.at.map((_, i) => px(i, r)), ys: t.at.map((_, i) => py(i, r)) });
  const grid = { kind: "line", stroke: c.ink, width: 1, opacity: 0.12 } as const;

  const web: Mark[] = bare ? [] : [
    ...s.ticks.filter((tick) => far(tick) > 0).map((tick): Mark => ({ ...grid, key: `grid:${tick}`, ...corners(far(tick)), close: true })),
    ...t.names.map((_, i): Mark => ({ ...grid, key: `spoke:${t.ids[i]}`, xs: [x, px(i, radius)], ys: [y, py(i, radius)] })),
    ...t.names.map((name, i) => {
      const lean = Math.sin(angle(i));
      const anchor = Math.abs(lean) < 0.2 ? "middle" : lean > 0 ? "start" : "end";
      return c.text(`place:${t.ids[i]}`, px(i, radius + 10), py(i, radius + 13), fit(name, FONT, anchor === "middle" ? c.width / 2 : side - 8), { anchor, opacity: 0.85 });
    }),
  ];
  const home = { xs: t.at.map(() => x), ys: t.at.map(() => y) };
  const shapes = t.series.flatMap((series, k): Mark[] => {
    if (series.off) return [];
    const at = series.values.map((v) => far(v ?? s.lo));
    const [xs, ys] = [at.map((r, i) => px(i, r)), at.map((r, i) => py(i, r))];
    return [
      // a closed line and its middle: an area whose base is one point
      { kind: "area", key: `area:${series.name}`, xs: [...xs, xs[0]], ys: [...ys, ys[0]], base: [...ys, ys[0]], curve: "straight", fill: c.colour(k), opacity: t.series.length > 1 ? 0.22 : 0.35, from: { xs: [...home.xs, x], ys: [...home.ys, y], base: [...home.ys, y] } },
      { kind: "line", key: `line:${series.name}`, xs, ys, stroke: c.colour(k), width: 2.5, close: true, from: home },
    ];
  });

  return {
    pick: "near",
    legend: top.legend,
    marks: [...top.marks, ...web, ...shapes],
    points: t.at.map((_, i) => ({ x: px(i, radius * 0.75), y: py(i, radius * 0.75) })),
    read: (i) => ({
      title: t.names[i],
      rows: t.series.flatMap((series, k) => (series.values[i] === null ? [] : [{ name: series.name, value: c.numbers.full(series.values[i]!), color: c.colour(k) }])),
      marks: t.series.flatMap((series, k) => (series.values[i] === null ? [] : [point(c, `focus:${series.name}`, px(i, far(series.values[i]!)), py(i, far(series.values[i]!)), c.colour(k))])),
    }),
  };
}
