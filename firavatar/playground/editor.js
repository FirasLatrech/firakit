import { PARTS, createAvatar } from "../dist/index.js";
import { describe } from "./describe.js";
import { copied, copyPng, copyText, download, pngBlob, say, svgUrl } from "./export.js";
import { panel, tabName, tabsFor } from "./picker.js";
import { INSTALL, codeFor, previewFor } from "./react.js";

const $ = (id) => document.getElementById(id);
let now; // { style, seed, traits, background, tab }
let format = "svg";

const svg = (size = 512) => createAvatar(now.style, { size, seed: now.seed, traits: now.traits, background: now.background }).svg;

function pick(key, value, traits) {
  if (key === "background") now.background = value;
  else now.traits = traits;
  const scroll = $("options").scrollTop;
  render();
  $("options").scrollTop = scroll;
  const chosen = key === "background"
    ? $("options").querySelector(`[data-colour="${CSS.escape(value)}"]`) ?? $("options").querySelector(".custom input")
    : $("options").querySelector(`[data-key="${key}"][data-value="${value}"]`);
  chosen?.focus({ preventScroll: true });
}

function render() {
  $("preview").innerHTML = svg();
  showCode();
  $("options").replaceChildren(...panel(now, now.tab, pick));
  for (const tab of $("tabs").children) tab.setAttribute("aria-selected", tab.dataset.tab === now.tab);
}

function showCode() {
  $("react").hidden = format !== "react";
  $("code").textContent = previewFor(now);
}

function open(tab) {
  now.tab = tab;
  render();
  $("options").scrollTop = 0;
}

function tabs() {
  $("tabs").replaceChildren(...tabsFor(now.style).map((tab) => {
    const button = Object.assign(document.createElement("button"), { type: "button", textContent: tabName(tab) });
    button.dataset.tab = tab;
    button.setAttribute("role", "tab");
    button.onclick = () => open(tab);
    return button;
  }));
}

export function openEditor(style, seed, background) {
  const start = background ?? "none";
  now = { style, seed, traits: PARTS[style].pick(seed), background: start, start };
  $("title").textContent = seed;
  $("subtitle").textContent = `${style} avatar`;
  $("toast").textContent = "";
  $("wish").value = "";
  $("understood").textContent = "";
  tabs();
  now.tab = tabsFor(style)[0];
  $("editor").showModal();
  open(now.tab);
  $("tabs").firstChild.focus({ focusVisible: false });
}

$("random").onclick = () => { now.traits = PARTS[now.style].pick(Math.random().toString(36).slice(2)); render(); };
$("reset").onclick = () => { now.traits = PARTS[now.style].pick(now.seed); now.background = now.start; render(); say($("toast"), "Back to the original"); };

$("describe").onsubmit = (e) => {
  e.preventDefault();
  const result = describe($("wish").value, now);
  Object.assign(now, { traits: result.traits, background: result.background });
  render();
  const done = result.changed.map(([key, value]) => `${key === "background" ? key : tabName(key)} ${value}`).join(", ");
  const parts = [done ? `Changed: ${done}.` : result.asked ? "It already looks like that." : "Nothing changed."];
  if (result.unknown.length) parts.push(`This style doesn't know: ${result.unknown.join(", ")}.`);
  $("understood").textContent = $("wish").value.trim() ? parts.join(" ") : "";
};

for (const button of $("formats").children) {
  button.onclick = () => {
    format = button.dataset.format;
    for (const other of $("formats").children) other.setAttribute("aria-pressed", other === button);
    showCode();
  };
}

const copy = {
  svg: () => copied($("toast"), copyText(svg()), "SVG"),
  png: () => copied($("toast"), copyPng(svg(1024), 1024), "PNG"),
  react: () => copied($("toast"), copyText(codeFor(now)), "React code"),
};
$("copy").onclick = () => copy[format]();
$("install").onclick = () => copied($("toast"), copyText(INSTALL), "Install command");
$("download").onclick = async () => {
  try {
    const url = format === "svg" ? svgUrl(svg())
      : format === "png" ? URL.createObjectURL(await pngBlob(svg(1024), 1024))
      : URL.createObjectURL(new Blob([codeFor(now)], { type: "text/plain" }));
    download(url, `firavatar-${now.seed}.${format === "react" ? "tsx" : format}`);
  } catch {
    say($("toast"), "The file could not be made");
  }
};
$("editor").onclick = (e) => { if (e.target === $("editor")) $("editor").close(); };
