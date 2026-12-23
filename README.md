# PNW permit directory core

An open-source Nymrel library for looking up historical public municipal portal links. This limited dataset is not a verified jurisdiction determination; agency links may have changed. Confirm the authority and current portal independently.

```js
import { lookup } from './directory.mjs';
console.log(lookup('Renton'));
```

No match means no record, not that no authority exists. No address-level guidance, permit decisions or customer records.

Run `node --test directory.test.mjs` with Node.js 22 or later.

MIT applies to the software and original documentation, not third-party sites or their content. [Nymrel](https://nymrel.com)
