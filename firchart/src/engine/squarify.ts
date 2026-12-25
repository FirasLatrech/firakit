/* Squarified treemap (Bruls, Huizing and van Wijk, 2000): areas follow the values and stay close to squares. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** The longest side ratio in a row of areas laid along `side`. */
function worst(row: number[], side: number): number {
  const total = row.reduce((a, b) => a + b, 0);
  return Math.max(...row.map((area) => Math.max((side * side * area) / (total * total), (total * total) / (side * side * area))));
}

/** One box per value, in the same order. Values must be above zero and sorted from large to small. */
export function squarify(values: number[], into: Box): Box[] {
  const total = values.reduce((a, b) => a + b, 0);
  const areas = values.map((v) => (v / total) * into.w * into.h);
  const out: Box[] = [];
  let { x, y, w, h } = into;
  for (let i = 0; i < areas.length; ) {
    const side = Math.min(w, h);
    const row = [areas[i++]];
    while (i < areas.length && worst([...row, areas[i]], side) <= worst(row, side)) row.push(areas[i++]);
    const used = row.reduce((a, b) => a + b, 0);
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
