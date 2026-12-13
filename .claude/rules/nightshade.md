# Nightshade methodology

- Apply these design-system conventions alongside the project's own rules and any framework methodology it uses.
  Follow the project's design system when it defines a more specific convention.
- An app grown directly from the seed owns its palette, styles and components.
- Apps using a shared system import its public API. Keep product-specific changes in the app and propose reusable
  additions to the shared package.

## Tokens and context

- Trace a component value back to its source. Settings can use scale steps, and tone roles can use canvas roles.

```text
--color-primary-500 → --tone-500 → --tone-fill → --Btn-fill
--input-size-s-major-height → --input-major-height → --Btn-size
```

- Set scales, settings and canvas roles at `:root` in the system's layer.
- Pair surfaces with their matching borders, such as `--surface-deep` and `--border-deep`. Use `--tone-fill` for a
  solid control.
- Shadow roles supply a color. The component supplies offsets, blur and spread.
- Set subtree context with `.tone-<name>` and `.input-size-<xs|s|m|l|xl>`. The root defaults to `base` and `m`.
- Declare tone role overrides on each affected context so they resolve against its ramp.
- Use an existing role when it names the intended use. A multi-tone control can also read a context step such as
  `--tone-200`. A single-tone component may read its named ramp directly.
- Keep `light-dark()` in the palette and roles. Give roles at least two words and omit type suffixes.
- A new tone role must have meaning across tones. A new canvas role must have meaning across levels.

## Palette

- Commit the spec and generated `palette.css` together. Import the CSS alongside `@nightshadeui/stylesheets`.
- Prototypes can import the starter at `@nightshadeui/stylesheets/palette.css`.
- Include `base` and `primary` in a custom ramp list. To add a tone, add a ramp and regenerate its class.
- Check foregrounds against their backgrounds in both schemes.

```bash
npx nightshade palette -f src/main/stylesheets/palette.json -o src/main/stylesheets/palette.css
```

## Size and type

- Use `--sp*` for spacing and `--font-size-*` for pixel-based type steps. Reserve `em` and `rem` for letter spacing.
- Size single-line controls as border boxes using `--input-major-height`. Use the minor height for companions.
- Take padding and gap directly from the size context. Set a round control's radius to half its height.
- Inherit the body line height (default `--sp2`) for single-line controls and labels on the spacing grid.
- Give text that can wrap an appropriate line height. For paragraphs, descriptions, messages and empty notices,
  apply `.prose` or set `line-height: var(--line-height-prose)` on the text or its prose container.
- Reserve `h1`–`h6` for the hierarchy of documents and prose. Give application titles and panel headers their own
  component, role class or utility, such as `SectionTitle.vue`. Define their typography in the app’s design system.
- Give prose headings and `pre` their own size and unitless line height. Scope inline code sizing to prose.

## Components

- Arrange standard controls in an `HGroup` for a row or a `VGroup` for a column. Choose the `gap` for the
  grouping, such as `gap="2"` between stacked fields or `gap="0-5"` between a field and its hint.
- When using the standard Vue components, use `Hint` for de-emphasized descriptions and empty notices.
  Supply plain text through `text`, or use the default slot for inline markup such as links.
- Label a toggle or checkbox by wrapping the control and a `FieldLabel` in `HGroup tagName="label"`.
  The native label makes its text clickable. Style `.FieldLabel` in the app layer to customize both these labels
  and the text-style labels on inputs.

- Initialize `--<Component>-*` variables on the root class and read them without per-use fallbacks. They are
  implementation details.
- Name a color after its role, a full value after its CSS property, and a length after its metric. Put a part before
  its role or property, as in `--Slider-track-background`. Omit `-color` and `-surface` suffixes.

```css
.Btn {
    --Btn-size: var(--input-major-height);
    --Btn-shadow: var(--tone-shadow);
    --Btn-box-shadow: 0 1px 2px var(--Btn-shadow);
}
```

- Use PascalCase for root and part classes (`Btn`, `Label`). Prefix modifiers and states with the component name
  (`Btn-flat`, `Toggle-forceFocus`).
- Adopt the shared props that apply to the control: `tone`, `size`, `flat`, `outline`, `ghost`, `round`,
  `translucent`, `disabled` and `force*`.
- Explicit props override `$nightshade.defaults`. Omit unset tone and size classes so controls inherit the region's
  context.
- Emit `update:modelValue` for v-model. Keep the content slots `before`, default and `after`.
- Use the shared disabled settings. For hover, use the overlay on fills and the filter on wells.
- Draw focus using the tone's focus roles with `:focus-visible`, or `:focus-within` on a field wrapper.
- Base buttons fill with `--tone-0`, which matches `--surface-base`. On that surface, use `outline` for a visible
  edge. On a shaded panel, the base fill can stand on its own. Use `ghost` for an action that blends into its panel.
- Use `tint` on a button for chip colors. For partial selection, pair it with `aria-pressed="mixed"`.
- In an outlined button group, give every option `outline`, omit `ghost` throughout and show selection with `tone`.
  Each option then draws its border from its own `--tone-border`. In a borderless toolbar, inactive actions can use `ghost`.

## Cascade layers

- Declare the order before CSS imports and first in the app's HTML head. Use the same order in both places.

```css
@layer nightshade, nightshade-docs, nightshade-components, acme;
```

- List wrapped libraries between `nightshade-components` and the system's layer (`acme` above).
- For VitePress, use `cssLayerOrder()` from `nightshade/vite`.
- Place `cssLayer()` before `vue()` to layer library components. Keep layer declarations in the build and CSS entry.
- An app can leave its component CSS unlayered. Put resets that supply defaults before the components they target.

## Checks and references

- After editing CSS, run `npx nightshade-methodology tokens <dir>…` on the affected directories.
- Use the `nightshade` skill for the [control compositions](../../.agents/skills/nightshade/references/compositions.md) and
  the [app stylesheet recipe](../../.agents/skills/nightshade/references/recipes/app-stylesheet.md).
