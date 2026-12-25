/*
 * Lays the cards like bricks: each goes where it sits highest, and a wide one spans two columns. When a wide card
 * would leave a hole, a narrower card that comes a little later takes the place first.
 */
const GAP = 14;
const AHEAD = 6;

export function masonry(box, cards) {
  let min = 250;
  let pending = 0;

  function arrange() {
    cancelAnimationFrame(pending);
    pending = 0;
    const pad = parseFloat(getComputedStyle(box).paddingLeft);
    const width = box.clientWidth - pad * 2;
    if (width <= 0) return;
    const columns = Math.max(1, Math.floor((width + GAP) / (min + GAP)));
    const column = (width - GAP * (columns - 1)) / columns;
    const visible = cards.filter((card) => !card.el.hidden);
    // all widths first, then all heights: reading between writes would lay the page out 40 times
    for (const card of visible) {
      card.span = card.wide && columns > 1 ? 2 : 1;
      card.el.style.width = `${column * card.span + GAP * (card.span - 1)}px`;
    }
    const queue = visible.map((card) => ({ card, height: card.el.offsetHeight }));
    const bottoms = Array(columns).fill(0);
    while (queue.length) {
      let best;
      for (let i = 0; i < Math.min(AHEAD, queue.length); i++) {
        const { span } = queue[i].card;
        for (let at = 0; at + span <= columns; at++) {
          const under = bottoms.slice(at, at + span);
          const y = Math.max(...under);
          const hole = under.reduce((sum, bottom) => sum + y - bottom, 0);
          const score = y + hole + i * 24; // order matters, a hole matters more
          if (!best || score < best.score) best = { i, at, y, score };
        }
      }
      const [{ card, height }] = queue.splice(best.i, 1);
      card.el.style.transform = `translate(${Math.round(pad + best.at * (column + GAP))}px, ${Math.round(pad + best.y)}px)`;
      bottoms.fill(best.y + height + GAP, best.at, best.at + card.span);
    }
    box.style.height = `${Math.max(0, ...bottoms) - (visible.length ? GAP : 0) + pad * 2}px`;
  }

  const soon = () => (pending ||= requestAnimationFrame(arrange));
  const watch = new ResizeObserver(soon);
  watch.observe(box.parentElement); // not the box itself: its height is what this sets
  for (const card of cards) watch.observe(card.el);

  return {
    arrange,
    /** The narrowest a column may be. */
    size(next) {
      min = next;
      arrange();
    },
  };
}
