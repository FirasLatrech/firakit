/* The board of faces. More are added as the end comes near, so it never runs out. */
import { createAvatar } from "../dist/index.js";
import { paintIcons } from "./icons.js";
import { faces } from "./looks.js";
import { button, el } from "./ui.js";

const PAGE = 60;

export function wall(grid, end, { onOpen, onCopy, onCount }) {
  let more;
  let background = "";
  const draw = ({ style, seed }) => createAvatar(style, { seed, size: 256, background: background || undefined }).svg;

  function tile(face, i) {
    const item = el("li");
    item.style.setProperty("--i", Math.min(i, 40));
    const open = button("face", "", () => onOpen(face, background));
    open.setAttribute("aria-label", `Open ${face.seed}, ${face.style} avatar`);
    open.title = `${face.seed}, ${face.style}`;
    open.innerHTML = draw(face);
    const copy = button("copy", "", () => onCopy(draw(face)));
    copy.setAttribute("aria-label", `Copy ${face.seed}, ${face.style}, as SVG`);
    copy.innerHTML = '<span data-icon="copy"></span>copy';
    paintIcons(copy);
    item.append(open, copy);
    return item;
  }

  function add() {
    const found = more.next(PAGE);
    grid.append(...found.map(tile));
    onCount(grid.children.length);
    watch.unobserve(end);
    if (found.length === PAGE) watch.observe(end); // observing again reports at once if the end is still in view
  }
  const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && add(), { rootMargin: "900px" });

  return {
    /** Starts the board again with other faces. */
    show(query, colour) {
      background = colour;
      more = faces(query);
      grid.classList.toggle("plain", !background);
      grid.replaceChildren();
      add();
      return grid.children.length;
    },
  };
}
