# firavatar

SVG avatars that stay the same for the same seed. Zero dependencies. Part of [Firakit](../README.md).

It is not published to npm. Build it (`npm install && npm run build`) and import from `dist/`:

```ts
import { createAvatar } from "./firavatar/dist/index.js";

createAvatar("ink", { seed: "firas" }).svg;
createAvatar("pop", { seed: "firas", traits: { gear: "astronaut" } }).svg;
createAvatar("ink", { seed: "firas", traits: { glasses: "round", hat: "cap" } }).toDataUri();
```

## Styles

`ink` draws black-ink cartoon faces. `pop` draws flat colour faces turned to one side, with hair or headgear.
`candy` draws loud, thick-lined cartoon faces with big hair.
`freckle` draws freckled faces with a thinner pen and a small palette.
`PARTS[style]` lists a style's parts and choices (`traits`) and what a seed picks (`pick`).
The playground's look search works on `ink`.

The face styles have a transparent background unless you pass `background`.

## Options

`seed`, `size` (default 128), `background`, `traits`.

`size` must be a positive number and `background` a colour (`"none"`, a name, hex, or a function such as `rgb()`);
anything else throws. Traits a style does not have are ignored.

`registerStyle({ name, backgrounds, draw })` adds your own style.

Faces have 29 hairstyles, 7 face shapes, 10 eyes, 7 brows, 6 noses and 11 mouths, plus beards, glasses, hats and details.

## Playground search

Type a name to get its faces, or looks such as `glasses beard`, `curly` or `cap smile` to list only faces that have them.
Put a name in quotes if it is also a look, such as `"Bob"`.

## Depth

`createAvatar(style, { depth: true })` wraps the face layers in `<g data-z="…">`. The playground moves them apart
so a face seems to turn toward the pointer. Copied and saved avatars are the flat drawing.

## Describe a face

In the playground editor, type what you want, such as `curly blue hair, glasses, sad` or `no beard, pink background`.
It matches known words in the browser; it is not an AI model.

## Develop

```sh
npm install
npm test             # builds, then runs the tests
npm run playground   # http://localhost:4321/playground/
```

## License

[MIT with the Commons Clause](../LICENSE), the same as the rest of Firakit.
