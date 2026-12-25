// Turning an SVG string into things people can paste or keep.
export const svgUrl = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;


export function download(url, name) {
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
}

// async, so a missing clipboard (an insecure address) is reported like a refusal
export const copyText = async (text) => navigator.clipboard.writeText(text);

/** Shows a short message in an element, then clears it. */
export function say(el, text) {
  el.textContent = text;
  clearTimeout(el.timer);
  el.timer = setTimeout(() => (el.textContent = ""), 1600);
}

export const copied = (el, work, what) => work.then(() => say(el, `${what} copied`), () => say(el, "The browser blocked the clipboard"));

/** Saves an SVG string as a PNG at twice its size, over a solid background. */
export async function savePng(svg, background, name) {
  const [width, height] = [/width="([\d.]+)"/, /height="([\d.]+)"/].map((r) => Number(svg.match(r)[1]));
  const image = new Image();
  image.src = svgUrl(svg);
  await image.decode();
  const canvas = Object.assign(document.createElement("canvas"), { width: width * 2, height: height * 2 });
  const pen = canvas.getContext("2d");
  pen.fillStyle = background;
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(image, 0, 0, canvas.width, canvas.height);
  const url = URL.createObjectURL(await new Promise((done) => canvas.toBlob(done)));
  download(url, name);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
