/** Eighteen cells with the transparent dot and the custom one: three even rows in the sidebar. */
const NAMES = {
  "#ffffff": "white", "#fcecdb": "cream", "#f4dcc0": "sand", "#ffe08a": "yellow", "#ffc6a1": "peach",
  "#ff8f80": "coral", "#ffc2d4": "pink", "#e3d5ff": "lilac", "#a78bfa": "purple", "#c9e8ff": "sky",
  "#5b9dff": "blue", "#cdf3d3": "mint", "#4fd18b": "green", "#2fb7ac": "teal", "#64748b": "slate", "#1f2430": "navy",
};
export const COLOURS = Object.keys(NAMES);
export const colourName = (value) => (!value || value === "none" ? "transparent" : NAMES[value] ?? value);

/** A row of colour dots ("" or "none" is transparent), ending with one that opens the system colour picker. */
export function swatches(box, values, current, onPick) {
  const custom = document.createElement("label");
  custom.className = "custom";
  custom.title = "custom colour";
  custom.innerHTML = '<input type="color" aria-label="Custom background colour" value="#8ab4ff">';
  const input = custom.firstChild;

  const press = (value) => {
    for (const dot of box.querySelectorAll("button")) dot.setAttribute("aria-pressed", dot.dataset.colour === value);
    const own = Boolean(value) && !values.includes(value);
    custom.classList.toggle("on", own);
    custom.style.background = own ? value : "";
    if (own) input.value = value;
  };
  const choose = (value) => { press(value); onPick(value); };
  input.onchange = () => choose(input.value);

  box.replaceChildren(...values.map((value) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.dataset.colour = value;
    const clear = !value || value === "none";
    if (!clear) dot.style.background = value;
    dot.classList.toggle("clear", clear);
    dot.setAttribute("aria-label", clear ? "Transparent background" : `${colourName(value)} background`);
    dot.title = colourName(value);
    dot.onclick = () => choose(value);
    return dot;
  }), custom);
  press(current);
  return press;
}
