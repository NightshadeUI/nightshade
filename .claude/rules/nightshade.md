# Nightshade methodology

## Scope and ownership

- The task determines which conventions apply. Project rules and the local design system take precedence.
- An app grown from Nightshade owns its palette, styles and components.
- Apps that share a design system consume its public API. Product-specific styles stay in the app.
- The [system model](../../.agents/skills/nightshade/references/model.md) covers token ownership and cascade layers.
  The [stylesheet reference](../../.agents/skills/nightshade/references/app-stylesheet.md) shows app and workspace entries.

## Palette and tokens

- The [palette spec](../../.agents/skills/nightshade/references/palette.md) and generated `palette.css` live together in version
  control. The CSS entry imports the palette alongside `@nightshadeui/stylesheets`.
- Custom palettes include `base` and `primary`. Each additional ramp generates a tone class.
- Scales, settings and canvas roles live at `:root` in the system layer.
- `.tone-<name>` and `.input-size-<xs|s|m|l|xl>` set context for a subtree. The root defaults to `base` and `m`.
- The [token catalog](../../.agents/skills/nightshade/references/tokens.md) lists the defaults at each tier.

```text
--color-primary-500 → --tone-500 → --tone-fill → --Btn-fill
--input-size-s-major-height → --input-major-height → --Btn-size
```

## Color roles

- Canvas roles work across levels. Each surface pairs with its border, such as `--surface-deep` and `--border-deep`.
- Tone roles work across tones. Overrides belong on each affected context so they resolve against its ramp.
- Solid controls pair `--tone-fill` with `--tone-fill-text`. Shadow roles supply color and the control owns geometry.
- Multi-tone controls read roles or context steps such as `--tone-200`. Single-tone components can read a named ramp.
- Role names have at least two words and omit type suffixes. `light-dark()` belongs in palettes and roles.

## Size and type

- Spacing follows `--sp*`. Type sizes follow the pixel scale `--font-size-*`. Only letter spacing uses `em` or `rem`.
- Buttons and single-line fields use `--input-major-height` as their border-box height. Companions use the minor height.
- Padding and gaps come from the size context. Round controls have a radius of half their height.
- Single-line controls inherit the body line height (`--sp2` by default).
- Wrapping text, descriptions and empty notices use `.prose` or `line-height: var(--line-height-prose)`.
- Document headings (`h1`–`h6`) and `pre` have their own sizes and unitless line heights. Inline code sizing is
  scoped to prose. Application titles and panel headers use a component or role class such as `.SectionTitle`.

## Components

- The [component grammar](../../.agents/skills/nightshade/references/components.md) covers local variables, props and states.
- The root class initializes private `--<Component>-*` variables. Reads have no per-use fallbacks.
- A color takes a role name, a full value takes a CSS property and a length takes a metric.
  Parts precede the role or property, as in `--Slider-track-background`. Names omit `-color` and `-surface` suffixes.

```css
.Btn {
    --Btn-size: var(--input-major-height);
    --Btn-shadow: var(--tone-shadow);
    --Btn-box-shadow: 0 1px 2px var(--Btn-shadow);
}
```

- Root and part classes use PascalCase (`Btn`, `Label`). Modifiers and states include the root name (`Btn-flat`).
- Shared props include `tone`, `size`, `flat`, `outline`, `ghost`, `round`, `translucent` and `disabled`.
- Explicit props override `$nightshade.defaults`. Unset tone and size inherit the region's context.
- `forceHover`, `forceFocus` and `forceActive` expose interaction states for demos and tests.
- Model updates emit `update:modelValue`. Content slots are `before`, default and `after`.
- Disabled controls share opacity and filter settings. Hover uses an overlay on fills and a filter on wells.
- Focus uses tone roles with `:focus-visible` on a control or `:focus-within` on its field wrapper.

## Patterns

- `HGroup` arranges a row and `VGroup` a column. `gap="2"` separates fields and `gap="0-5"` pairs a field with a `Hint`.
- `Hint` shows descriptions and empty notices. It accepts plain `text` or inline markup in its default slot.
- [Field labels](../../.agents/skills/nightshade/references/field-labels.md) pair one `Toggle` or `Checkbox` with a `FieldLabel`
  inside `HGroup tagName="label"`. The native label makes the text clickable.
- [Radio buttons](../../.agents/skills/nightshade/references/radio-buttons.md) share one selected value.
  Each `Checkbox type="radio"` shares the group name and derives its boolean from the selected ID.
- A base button matches `--surface-base`. An outline marks its edge there. A shaded panel can supply the contrast.
- `ghost` blends into a panel. `tint` uses chip colors and pairs with `aria-pressed="mixed"` for partial selection.
- [Selectable button groups](../../.agents/skills/nightshade/references/selectable-button-groups.md) use a named
  `InputGroup role="group"`. Every `Btn` has `tint` without `outline` or `ghost`.
  Selection drives both `aria-pressed` and `tone` (`primary` when selected, `base` otherwise).
- [Confirmation dialogs](../../.agents/skills/nightshade/references/confirmation-dialogs.md) anchor a `ContextPopup` to the trigger.
  Only confirmation performs the action. Cancel and `hide` dismiss the popup.
- A [message composer](../../.agents/skills/nightshade/references/message-composer.md) shares one `InputBase` frame across
  a textarea and its actions.

## Cascade layers

- The same layer order appears before CSS imports and first in the HTML head.
- Wrapped libraries sit between `nightshade-components` and the system layer (`acme` here).

```css
@layer nightshade, nightshade-docs, nightshade-components, acme;
```

- `cssLayerOrder()` from `nightshade/vite` supplies the order for VitePress.
- `cssLayer()` precedes `vue()` in library builds. App components can remain unlayered.
- Resets that supply defaults precede the components they affect.

## Change checks

- `npx nightshade-methodology tokens <dir>…` checks CSS in the affected directories.
- Palette changes include regenerated CSS and a contrast check for text, fills and focus in both schemes.
