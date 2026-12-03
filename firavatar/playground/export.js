// Turning an SVG string into things people can paste or keep.
export const svgUrl = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

/** A square PNG of the avatar; a transparent background stays transparent. `svg` must already be that size. */
export function pngBlob(svg, size) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onerror = reject;
    image.onload = () => {
      const canvas = Object.assign(document.createElement("canvas"), { width: size, height: size });
      canvas.getContext("2d").drawImage(image, 0, 0, size, size);
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("no image"))), "image/png");
    };
    image.src = svgUrl(svg);
  });
}

export function download(url, name) {
  Object.assign(document.createElement("a"), { href: url, download: name }).click();
}

// async, so a missing clipboard (an insecure address) is reported like a refusal
export const copyText = async (text) => navigator.clipboard.writeText(text);
/** The promise goes in unresolved, so Safari still counts the copy as part of the click. */
export const copyPng = async (svg, size) => navigator.clipboard.write([new ClipboardItem({ "image/png": pngBlob(svg, size) })]);

/** Shows a short message in an element, then clears it. */
export function say(el, text) {
  el.textContent = text;
  clearTimeout(el.timer);
  el.timer = setTimeout(() => (el.textContent = ""), 1600);
}

export const copied = (el, work, what) => work.then(() => say(el, `${what} copied`), () => say(el, "The browser blocked the clipboard"));
