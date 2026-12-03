import { createElement, forwardRef } from "react";
import { createAvatar } from "./avatars/index.js";

/** An avatar as an <img>. The same seed always gives the same face, on the server and in the browser. */
export const Avatar = forwardRef(function Avatar({ seed, variant = "ink", size = 64, background, traits, alt, ...rest }, ref) {
  // without a seed every render would draw a different face, and server and browser would disagree
  if (seed === undefined || seed === null || seed === "") throw new Error("<Avatar> needs a seed, such as a user id or name");
  const avatar = createAvatar(variant, { seed: String(seed), size, background, traits });
  return createElement("img", { width: size, height: size, alt: alt ?? String(seed), ...rest, ref, src: avatar.toDataUri() });
});
