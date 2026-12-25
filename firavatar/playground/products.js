/* The product menu: it opens under the arrow, and the up and down keys walk through it. */
const WIDTH = 228;

export function products(menu, arrow) {
  menu.addEventListener("beforetoggle", (e) => {
    if (e.newState !== "open") return;
    const at = arrow.getBoundingClientRect();
    menu.style.left = `${Math.max(Math.min(at.right - 190, innerWidth - WIDTH - 8), 8)}px`;
    menu.style.top = `${at.bottom + 8}px`;
  });
  // the arrow button and the menu share a parent, so this works from either
  menu.parentElement.addEventListener("keydown", (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step || !menu.matches(":popover-open")) return;
    e.preventDefault();
    const links = [...menu.querySelectorAll("a")];
    const at = links.indexOf(document.activeElement);
    links[at < 0 ? (step > 0 ? 0 : links.length - 1) : (at + step + links.length) % links.length].focus();
  });
}
