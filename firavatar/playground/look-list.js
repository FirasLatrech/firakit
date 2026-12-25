/* The looks in the sidebar, each drawn on a small face. On a narrow window the list is a menu in the toolbar. */
import { createAvatar, listStyles } from "../dist/index.js";
import { describe } from "./describe.js";
import { GROUPS, canShow } from "./looks.js";
import { blankFace } from "./spec.js";
import { button, el, menu } from "./ui.js";

const ANY = "all looks";
const SHOW_OFF = ["candy", "freckle", "pop", "ink"]; // which style draws a look when every style is on the board
const CLEAR = { candy: { skin: "peach", tone: "blue", hair: "quiff" }, freckle: { skin: "peach", tone: "coral", hair: "quiff" }, pop: { skin: "peach", tone: "brown", hair: "mop" } }; // reads well when small

function glyph(style, look) {
  const face = blankFace(style);
  const { traits } = describe(look, { ...face, traits: { ...face.traits, ...CLEAR[style] } });
  const { svg } = createAvatar(style, { seed: face.seed, traits, size: 52, background: "#dfe6f5" });
  return svg.replace('viewBox="0 0 100 100"', 'viewBox="11 11 78 78"'); // closer, so the face fills the row
}

export function lookList({ list, narrow, count }, onPick) {
  let chosen = "";
  let pickMenu;

  function row(look, styles) {
    const line = button("", "", () => pick(look));
    line.innerHTML = glyph(SHOW_OFF.find((style) => styles.includes(style) && (!look || canShow(style, look))), look);
    line.append(el("span", "", look || ANY));
    line.dataset.look = look;
    return line;
  }
  function mark() {
    for (const line of list.querySelectorAll("button")) line.setAttribute("aria-pressed", line.dataset.look === chosen);
    pickMenu.set(chosen || ANY);
  }
  function pick(look) {
    chosen = look;
    mark();
    onPick(look);
  }

  return {
    /** Lists what these styles can show, and lets go of a look they cannot. Returns the look that is left. */
    use(style) {
      const styles = style === "all" ? listStyles() : [style];
      const able = (look) => styles.some((s) => canShow(s, look));
      const groups = Object.entries(GROUPS).map(([name, looks]) => [name, looks.filter(able)]).filter(([, looks]) => looks.length);
      const looks = groups.flatMap(([, names]) => names);
      if (!looks.includes(chosen)) chosen = "";
      list.replaceChildren(row("", styles), ...groups.flatMap(([name, names]) => [el("h3", "", name), ...names.map((look) => row(look, styles))]));
      pickMenu = menu("Look", [ANY, ...looks], chosen || ANY, (name) => pick(name === ANY ? "" : name));
      narrow.replaceChildren(pickMenu);
      count.textContent = looks.length;
      mark();
      return chosen;
    },
  };
}
