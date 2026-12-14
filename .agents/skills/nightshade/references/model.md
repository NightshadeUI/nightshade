# The design system

Nightshade supplies CSS primitives. The app or its shared design package owns the system built on them.

## Scope and ownership

- `@nightshadeui/stylesheets` supplies scales, settings, contexts, roles, a reset and utilities.
- The app owns its [palette](palette.md), typography and the meaning of its tones.
- `@nightshadeui/components` supplies optional Vue controls. `nightshade` bundles the styles and controls.
- Canvas, particles, scrolling and the documentation theme are independent opt-ins.
- Apps that share a [design package](shared-system.md) consume its public API. One-off styles stay in the app.

## Principles

- Simplicity comes first. An existing step or role often covers a new use.
- Shared values extend a scale. Details specific to one control stay local.
- CSS carries theme choices through inheritance. The browser selects the active color scheme.
- Single-line control heights align buttons, fields and companions on the spacing grid.
- A tone can emphasize a consequence. The button label names the action.

## Token tiers

- [Scales and settings](tokens.md) live at `:root`. A scale groups steps and a setting chooses a default.
- Context selects a ramp and control size for an element and its descendants.
- Roles describe a use, such as a fill or a border.
- [Component variables](components.md) hold the control's own geometry and colors.

```text
--color-primary-500 → --tone-500 → --tone-fill → --Btn-fill
--input-size-s-major-height → --input-major-height → --Btn-size
```

### Context

- Each generated `.tone-<name>` class sets `--tone-0` through `--tone-950` and `--tone-contrast`.
- The styles supply the root's `base` context and the mirrored `.tone-inverse`.
- `.input-size-<size>` selects the control metrics. The root uses `m`.

### Roles

- Canvas roles such as `--surface-deep` keep their root values across tone changes.
- Tone roles resolve on each context. A root-only override would inherit the root's resolved value.
- A multi-tone control reads a role or context step. A fixed primary accent can read `--color-primary-600`.
- This override resolves the border against each local ramp, including the neutral contexts.

```css
:root,
[class^="tone-"],
[class*=" tone-"] {
    --tone-border: var(--tone-700);
}
```

## Cascade layers

<!-- #region cascade -->

- CSS fixes each layer's position on first use. A component stylesheet can load before the app entry.
- The CSS entry and the first style in the HTML head declare the same order.
- Wrapped libraries sit between `nightshade-components` and the system layer, here `acme`.

```css
@layer nightshade, nightshade-docs, nightshade-components, acme;

@import '@nightshadeui/stylesheets';
@import './palette.css' layer(acme);
@import './type.css' layer(acme);
@import './roles.css' layer(acme);
```

```html
<style>
    @layer nightshade, nightshade-docs, nightshade-components, acme;
</style>
```

### Vite and VitePress

- `cssLayerOrder(['acme'])` from `nightshade/vite` prepends the order to built CSS and the development page.
- The docs theme config already registers the three Nightshade layers.
- `cssLayer()` runs before `vue()` and wraps library component styles during builds and hot updates.
- Its default scope covers Vue components outside `node_modules`. For overlapping `{ dir }` options,
  the narrower plugin comes first.

```ts
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { cssLayer } from 'nightshade/vite';

export default defineConfig({
    plugins: [cssLayer('acme'), vue()],
});
```

### App overrides

- For normal author styles, later layers outrank earlier ones regardless of specificity.
- Unlayered page and component styles outrank normal layered declarations.
- Resets that supply defaults belong before the components they affect. Deliberate overrides come after them.
- [CSS Cascade Level 5](https://www.w3.org/TR/css-cascade-5/#cascade-sort) reverses layer precedence for `!important`.

<!-- #endregion cascade -->
