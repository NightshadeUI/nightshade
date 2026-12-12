# @nightshadeui/components

Standard Nightshade components for Vue 3 include buttons, badges, chips, text inputs, toggles, sliders, layout groups and overlays. They read the styles' roles and context, and share visual props such as `tone`, `size`, `flat`, `outline`, `ghost`, `round` and `translucent`.

```bash
npm i @nightshadeui/stylesheets @nightshadeui/components
```

Import the ones you use. Each brings its own CSS, in the `nightshade-components` layer:

```ts
import '@nightshadeui/stylesheets';
import { Btn, HGroup } from '@nightshadeui/components';

app.component('Btn', Btn);
app.component('HGroup', HGroup);
```

`standardComponents` maps every name to its component, to register them all. Set app-wide defaults with `app.provide('$nightshade', reactive({ defaults: { round: true } }))`. Each control's `--<Component>-*` locals are how it is written, not a restyle API.

Their CSS sits in the `nightshade-components` layer. A system's components land in its layer through `cssLayer()` from `@nightshadeui/vite` (or `nightshade/vite`); an app's own can stay unlayered.

`RouterBtn` needs `vue-router` 4 or 5. Overlays teleport into an element with `id="overlays"`.
