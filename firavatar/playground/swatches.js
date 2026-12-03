/** Eighteen cells with the transparent dot and the custom one: three even rows in the sidebar. */
export const COLOURS = [
  "#ffffff", "#fcecdb", "#f4dcc0", "#ffe08a", "#ffc6a1",
  "#ff8f80", "#ffc2d4", "#e3d5ff", "#a78bfa", "#c9e8ff",
  "#5b9dff", "#cdf3d3", "#4fd18b", "#2fb7ac", "#64748b", "#1f2430",
];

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
    dot.setAttribute("aria-label", clear ? "Transparent background" : `Background ${value}`);
    dot.title = clear ? "transparent" : value;
    dot.onclick = () => choose(value);
    return dot;
  }), custom);
  press(current);
  return press;
}
