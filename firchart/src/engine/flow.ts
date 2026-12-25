/* Where the boxes of a flow chart go: columns by how far along they are, heights by how much passes through. */
export interface Link {
  from: string;
  to: string;
  value: number;
}
export interface Node {
  name: string;
  depth: number;
  value: number;
  y: number;
  h: number;
}

export function layout(links: Link[], top: number, height: number) {
  const names = [...new Set(links.flatMap((l) => [l.from, l.to]))];
  const depth = new Map(names.map((n) => [n, 0]));
  // a box sits one column after the furthest box that feeds it; if that never settles, the flow goes in a circle
  for (let round = 0; ; round++) {
    let moved = false;
    for (const l of links) {
      if (depth.get(l.to)! > depth.get(l.from)!) continue;
      depth.set(l.to, depth.get(l.from)! + 1);
      moved = true;
    }
    if (!moved) break;
    if (round > names.length) throw new Error("a sankey chart cannot flow in a circle: a box leads back to itself");
  }
  const sum = (name: string, end: "from" | "to") => links.reduce((total, l) => total + (l[end] === name ? l.value : 0), 0);
  const nodes: Node[] = names.map((name) => ({ name, depth: depth.get(name)!, value: Math.max(sum(name, "from"), sum(name, "to")), y: 0, h: 0 }));
  const last = nodes.reduce((m, n) => Math.max(m, n.depth), 0);
  const columns = Array.from({ length: names.length ? last + 1 : 0 }, (_, d) => nodes.filter((n) => n.depth === d));

  const crowd = columns.reduce((m, col) => Math.max(m, col.length), 1);
  const pad = Math.min(14, (height * 0.3) / crowd);
  // one scale for all columns, so equal values are equally tall everywhere
  const unit = columns.reduce((least, col) => Math.min(least, (height - pad * (col.length - 1)) / col.reduce((s, n) => s + n.value, 0)), Infinity);
  const byName = new Map(nodes.map((n) => [n.name, n]));
  const middle = (name: string) => byName.get(name)!.y + byName.get(name)!.h / 2;
  columns.forEach((col, d) => {
    // next to what feeds them, so fewer bands cross
    const pull = (n: Node) => links.reduce((s, l) => s + (l.to === n.name ? l.value * middle(l.from) : 0), 0) / (sum(n.name, "to") || 1);
    col.sort(d ? (a, b) => pull(a) - pull(b) : (a, b) => b.value - a.value);
    let y = top + (height - col.reduce((s, n) => s + n.value * unit, 0) - pad * (col.length - 1)) / 2;
    for (const n of col) {
      [n.y, n.h] = [y, n.value * unit];
      y += n.h + pad;
    }
  });
  return { nodes, byName, columns, last, unit };
}
