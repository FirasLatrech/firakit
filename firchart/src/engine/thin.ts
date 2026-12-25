/* Long series. A screen cannot show more than a few points per pixel, so the rest only costs time. */

/** The places worth drawing: in each pixel column the first, last, lowest and highest. The picture stays the same. */
export function thin(xs: number[], ys: number[]): number[] {
  if (xs.length <= 4 * (Math.abs(xs[xs.length - 1] - xs[0]) + 1)) return xs.map((_, i) => i);
  const keep = new Set<number>();
  for (let i = 0; i < xs.length; ) {
    const column = Math.floor(xs[i]);
    let [low, high, last] = [i, i, i];
    for (let j = i; j < xs.length && Math.floor(xs[j]) === column; j++) {
      if (ys[j] < ys[low]) low = j;
      if (ys[j] > ys[high]) high = j;
      last = j;
    }
    for (const k of [i, low, high, last].sort((a, b) => a - b)) keep.add(k);
    i = last + 1;
  }
  return [...keep];
}
