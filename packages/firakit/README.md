# firakit

Two-tone SVG icons and deterministic SVG avatars, with React components.

```bash
npm install firakit
```

## Icons in React

```tsx
import { BellIcon, HomeIcon } from "firakit/react";

<HomeIcon />
<BellIcon size={32} color="#2f6bff" tone={0.3} title="Notifications" />
```

Each icon is its own export, so your bundle holds only the ones you import. They follow the text
colour unless you give `color`, take any SVG prop, and work in Server Components. Names are the icon
name in PascalCase with `Icon` at the end: `map-pin` is `MapPinIcon`. Browse them at
[firicon.vercel.app](https://firicon.vercel.app).

## Avatars in React

```tsx
import { Avatar } from "firakit/react/avatar";

<Avatar seed={user.id} />
<Avatar seed="Sam" variant="candy" size={96} background="#ffe08a" />
```

`seed` is required: the same seed always gives the same face. Styles: `ink`, `pop`, `candy`,
`freckle`. Try them at [firavatar.vercel.app](https://firavatar.vercel.app).

## Without React

```js
import { iconSvg, searchIcons } from "firakit/icons";
import { createAvatar } from "firakit/avatars";

iconSvg("bell", { size: 20, color: "tomato" }); // an SVG string
searchIcons("delete");                          // ["trash", ...]
createAvatar("ink", { seed: "sam" }).svg;
```

`firakit/icons` carries the whole set, which suits servers and tools. Plain SVG files are exported
too: `firakit/svg/bell.svg`.

## Versions

While the version is below 1.0, icons and avatar parts may change between releases, so a seed can
give a different face after an upgrade.

## License

[MIT with the Commons Clause](LICENSE): use it freely, including in commercial products, but do not
sell it as an icon or avatar pack.
