/* Squarified treemap (Bruls, Huizing and van Wijk, 2000): areas follow the values and stay close to squares. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** The longest side ratio in a row of areas laid along `side`. Areas come from large to small, so only the two ends can be the worst. */
const worst = (largest: number, smallest: number, total: number, side: number) =>
  Math.max((side * side * largest) / (total * total), (total * total) / (side * side * smallest));

/** One box per value, in the same order. Values must be above zero and sorted from large to small. */
export function squarify(values: number[], into: Box): Box[] {
  const total = values.reduce((a, b) => a + b, 0);
  const areas = values.map((v) => (v / total) * into.w * into.h);
  const out: Box[] = [];
  let { x, y, w, h } = into;
  for (let i = 0; i < areas.length; ) {
    const side = Math.min(w, h);
    const row = [areas[i++]];
    let used = row[0];
    while (i < areas.length && worst(row[0], areas[i], used + areas[i], side) <= worst(row[0], areas[i - 1], used, side)) {
      used += areas[i];
      row.push(areas[i++]);
    }
    const thick = side ? used / side : 0;
    let along = 0;
    for (const area of row) {
      const long = thick ? area / thick : 0;
      out.push(w >= h ? { x, y: y + along, w: thick, h: long } : { x: x + along, y, w: long, h: thick });
      along += long;
    }
    if (w >= h) [x, w] = [x + thick, Math.max(0, w - thick)];
    else [y, h] = [y + thick, Math.max(0, h - thick)];
  }
  return out;
}
