# @nightshadeui/util

Framework-free helpers shared by the Nightshade packages: 2D vectors and boxes, math (`clamp`, `quantize`), DOM input state, and `readStored`/`writeStored` for `localStorage`.

```bash
npm i @nightshadeui/util
```

It's a dependency of the other packages; apps rarely need it directly.

The DOM entry and package root re-export the same browser input classes as `@flexent/dom`.

Mounted managers for the same window share one gesture recognizer and its `dragDistance` threshold. Each manager receives pointer and keyboard state updates until it unmounts. The last subscriber releases the window listeners.

```ts
import { InputStateManager } from '@nightshadeui/util/dom';

const input = new InputStateManager();
input.mount();
// When the owning view unmounts:
input.unmount();
```
