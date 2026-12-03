# firicon

Two-tone SVG icons on one 24px grid, as React components or SVG strings. No dependencies.
Browse them at [firicon.vercel.app](https://firicon.vercel.app).

```bash
npm install firicon
```

## React

```tsx
import { BellIcon, HomeIcon } from "firicon/react";

<HomeIcon />
<BellIcon size={32} color="#2f6bff" tone={0.3} title="Notifications" />
```

Each icon is its own export, so your app holds only the ones you import (about 1 KB for the first).
They follow the text colour unless you give `color`, take any SVG prop, and work in Server Components.
Names are the icon name in PascalCase with `Icon` at the end: `map-pin` is `MapPinIcon`.

## Without React

```js
import { iconSvg, searchIcons } from "firicon";

iconSvg("bell", { size: 20, color: "tomato" }); // an SVG string, ready to write to a .svg file
searchIcons("delete");                          // ["trash", ...]
```

ES modules: use `import`. `require()` also works on Node 20.19, 22.12 and newer.

## Versions

While the version is below 1.0, icons may change between releases.

## License

[MIT with the Commons Clause](LICENSE): use it freely, including in commercial products, but do not
sell it as an icon pack.
