# firavatar

SVG avatars that stay the same for the same seed, in four styles: `ink`, `pop`, `candy`, `freckle`.
No dependencies. Try them at [firavatar.vercel.app](https://firavatar.vercel.app).

```bash
npm install firavatar
```

## React

```tsx
import { Avatar } from "firavatar/react";

<Avatar seed={user.id} />
<Avatar seed="Sam" variant="candy" size={96} background="#ffe08a" />
```

`seed` is required: the same seed always gives the same face.

## Without React

```js
import { createAvatar } from "firavatar";

createAvatar("ink", { seed: "sam" }).svg;
```

ES modules: use `import`. `require()` also works on Node 20.19, 22.12 and newer.

## Versions

While the version is below 1.0, avatar parts may change between releases, so a seed can
give a different face after an upgrade.

## License

[MIT with the Commons Clause](LICENSE): use it freely, including in commercial products, but do not
sell it as an avatar pack.
