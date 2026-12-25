/*
 * Create with AI, with one box. A description is drawn here at once, from the words the playground knows. For more
 * than that, copy the prompt for any assistant (a photo can go with it) and paste its answer back. No key needed.
 */
import { createAvatar } from "../dist/index.js";
import { openEditor } from "./editor.js";
import { copyText, download, pngBlob } from "./export.js";
import { codeFor } from "./react.js";
import { fromWords, guide, readSpec } from "./spec.js";

const $ = (id) => document.getElementById(id);
const EXAMPLES = ["pop astronaut, happy", "candy, curly blue hair, glasses, pink background", "ink, beard and beanie", "freckle, pigtails, winking, yellow background"];
const NAMES = ["astronaut", "blue curls", "beard", "pigtails"];
const START = "Works with any assistant, and with a photo. No key needed.";
const looksLikeSpec = (text) => /^\s*[{`]|"(style|traits)"\s*:/.test(text);
let made, error;

const svg = (face, size = 512) => createAvatar(face.style, { ...face, size }).svg;

function note(text, bad = false) {
  $("maker-note").textContent = text;
  $("maker-note").classList.toggle("bad", bad);
}

function show(next) {
  made = next;
  $("made").hidden = $("mk-actions").hidden = !made;
  $("examples").hidden = Boolean(made);
  $("made").innerHTML = made ? svg(made) : ""; // the engine escapes everything it draws
}

/** Reads the box again: what is in it decides what is drawn and what the button does. */
function read(preferred) {
  const box = $("idea");
  const text = box.value.trim();
  box.style.height = "auto";
  box.style.height = `${box.scrollHeight}px`;
  error = undefined;
  if (looksLikeSpec(text)) {
    try {
      show(readSpec(text));
      note(`${made.style} avatar, ready`);
    } catch (failed) {
      error = failed.message; // the last good face stays while you type
      note(error, true);
    }
  } else {
    const face = text ? fromWords(text, preferred()) : undefined;
    show(face?.asked ? face : undefined);
    if (!text) note(START);
    else if (!face.asked) note("Copy the prompt, and let your AI draw this one.");
    else note(face.unknown.length ? `Drawn in ${face.style}, without: ${face.unknown.join(", ")}. An AI can get closer.` : `Drawn in ${face.style}.`);
  }
  const button = $("copy-prompt");
  button.textContent = error ? "copy error for AI" : "copy prompt";
  button.hidden = looksLikeSpec(text) && !error;
  button.disabled = !text;
}

async function ask(preferred) {
  const text = $("idea").value.trim();
  const message = error
    ? `That avatar was refused: ${error}\nPlease send the corrected JSON.`
    : `${guide()}\n---\n\nUsing the guide above, make this avatar:\n${text}\n\nAnswer with one JSON code block and nothing else.`;
  try {
    await copyText(message);
  } catch {
    return note("The browser blocked the clipboard", true);
  }
  if (error) return note("Error copied. Send it to your AI.");
  $("idea").value = "";
  $("idea").placeholder = "Now paste the answer here";
  read(preferred);
  note("Prompt copied. Paste it into your AI.");
}

const give = (text, what) => copyText(text).then(() => note(`${what} copied`), () => note("The browser blocked the clipboard", true));

/** `preferred` gives the styles to try first, from what is on the board. */
export function maker(open, preferred) {
  $("examples").append(...EXAMPLES.map((sentence, i) => {
    const tile = Object.assign(document.createElement("button"), { type: "button", title: sentence });
    tile.innerHTML = `${svg({ ...fromWords(sentence), background: "none" }, 152)}<span>${NAMES[i]}</span>`;
    tile.querySelector("svg").setAttribute("aria-hidden", "true");
    tile.onclick = () => {
      $("idea").value = sentence;
      read(preferred);
      $("idea").focus();
    };
    return tile;
  }));
  open.onclick = () => {
    $("maker").showModal();
    read(preferred);
    $("idea").focus();
  };
  $("maker").onclick = (e) => { if (e.target === $("maker")) $("maker").close(); };
  $("idea").oninput = () => read(preferred);
  $("copy-prompt").onclick = () => ask(preferred);
  $("made-edit").onclick = () => {
    $("maker").close();
    openEditor(made);
  };
  $("made-code").onclick = () => give(codeFor(made), "Code");
  $("made-svg").onclick = () => give(svg(made), "SVG");
  $("made-png").onclick = async () => download(URL.createObjectURL(await pngBlob(svg(made, 1024), 1024)), "firavatar.png");
}
