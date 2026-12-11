# The model

Nightshade supplies CSS primitives for an application-owned design system.

## Whose system

- An app grown directly from Nightshade owns its palette, tokens and components.
- Apps sharing a package such as `@acme/design` use its public API.
- Keep one-off styles in the app. Add reusable tokens, props and components to the shared package. Its maintainers
  decide what to propose upstream.

## What's in the seed

- `@nightshadeui/stylesheets` supplies scales, settings, context, roles, a reset and utilities.
- The app supplies its palette, generated with `@nightshadeui/cli` or `@nightshadeui/palette-generator`.

- `@nightshadeui/components` provides the optional Vue controls. The `nightshade` package bundles the styles and
  controls.
- Canvas, particles, scrolling and the documentation theme are independent opt-ins.

## Principles

- Start with the smallest set of tokens and props that covers the design.
  Extend an existing scale when a new value needs to be shared.
- Express theme choices in CSS. Once the palette is loaded, the browser
  applies the active color scheme and descendants inherit their context.
- Use single-line control heights to align buttons, fields and their companions.
- Let the product define what its tones mean. The starter `danger` ramp can
  draw attention to a destructive action. The action's label explains the consequence.

## The tiers

Token tiers describe where a value comes from. Follow the dependency from
the component back to the underlying scale. Two typical paths are:

```text
--color-primary-500 → --tone-500 → --tone-fill → --Btn-fill
--input-size-s-major-height → --input-major-height → --Btn-size
```

### Scales and settings

- Scales group values into steps, such as font sizes and ramp colors.
- Settings choose defaults, such as the body font and control border width.
- Both belong to the first tier. Values can build on others in the same tier, such as spacing steps derived from `--sp`.

### Context

- Context classes affect an element and its descendants.
- The generator emits a `.tone-<tone>` class for each ramp. It supplies `--tone-0` through `--tone-950` and
  `--tone-contrast`.
- The stylesheets supply the root's `base` context and the mirrored `.tone-inverse`.
- Use `.input-size-<size>` to select control metrics. The root uses size `m`.

### Roles

- Override canvas roles such as `--surface-deep` at `:root`. They keep their values across tone changes.
- Declare tone roles such as `--tone-fill` on each tone context. Each resolves against its local ramp, with
  overrides for the neutral contexts.
- To override a role across all tones, use the same context selectors in your system's layer.

```css
:root,
[class^="tone-"],
[class*=" tone-"] {
    --tone-border: var(--tone-700);
}
```

### Reading ramps directly

A button that takes any tone reads a role or the context ramp. A card designed
to keep its primary accent can read `--color-primary-600` directly.
Both follow the color scheme. Check contrast against the actual background.

### Component variables

Initialize local variables such as `--Btn-fill` on the component's root class.
Their values come from the roles, size context and scales the component needs.
See the [component grammar](components.md).

## Cascade layers

<!-- #region cascade -->

- For normal author styles, later layers outrank earlier ones regardless of specificity. Unlayered rules outrank
  named layers.
- For `!important`, layer precedence reverses. [CSS Cascade Level 5](https://www.w3.org/TR/css-cascade-5/#cascade-sort)

- CSS establishes a layer's position on first use. Declare the order before imports in the system's CSS entry.
- Start with the three Nightshade layers, then list wrapped libraries and your own layer.

```css
@layer nightshade, nightshade-docs, nightshade-components, acme;

@import '@nightshadeui/stylesheets';
@import './palette.css' layer(acme);
@import './type.css' layer(acme);
@import './roles.css' layer(acme);
```

A component stylesheet may load before the CSS entry. Put the same order first in the app's HTML head.

```html
<style>
    @layer nightshade, nightshade-docs, nightshade-components, acme;
</style>
```

- For VitePress, `cssLayerOrder(['acme'])` from `nightshade/vite` prepends the order to built CSS and the
  development page.
- The docs theme config already registers the three Nightshade layers.

Put `cssLayer()` before `vue()` to layer library component styles during builds and hot updates.

```ts
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { cssLayer } from 'nightshade/vite';

export default defineConfig({
    plugins: [cssLayer('acme'), vue()],
});
```

- By default the plugin targets Vue single-file components outside `node_modules`.
- Pass `{ dir }` for a specific source directory. When directories overlap, list the narrower plugin first.

### The app's CSS

- An app can leave page and component styles unlayered to override normal system styles.
- Put a reset such as `button { padding: 0 }` before the system layers if system buttons should keep their padding.
- Put deliberate app overrides after the system layers.

<!-- #endregion cascade -->

## Where things go

| Change | Where |
|--------|-------|
| Hue, curves or a new tone | Palette spec, then regenerate |
| Grid unit, radius, font or canvas role | System layer, on `:root` |
| Heading and code typography | System layer, on the relevant elements |
| Tone or density for a region | Context class on the region |
| Geometry of a control you write | Local variables on the control's root |
| Default props for standard controls | `$nightshade.defaults` |
