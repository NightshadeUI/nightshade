# Token catalog

The [system model](model.md) explains how scales, settings, context and roles supply values to components.

## Scales

### Color ramps

- The [palette generator](palette.md) writes `--color-<ramp>-<step>` for each ramp.
- Steps are `0`, `50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900` and `950`.
- Step 0 is the canvas end in both schemes. `--color-<ramp>-contrast` is black or white for step 500.
- The styles depend on `base` and `primary`. The starter also supplies `secondary`, `success`, `warning` and `danger`.

### Spacing and radius

- `--sp` defaults to 8px. Derived steps follow the root grid unit.
- Fractional steps are `--sp0-25`, `--sp0-5`, `--sp1-5` and `--sp2-5`.
- Whole steps run from `--sp1` through `--sp10`, then every fourth step from `--sp12` through `--sp100`.
- `--radius-m` defaults to 4px. `--radius-s` is half and `--radius-l` is double.
- A round control's radius is half its own height.

### Type

- `--font-size-xxxs`, `--font-size-xxs`, `--font-size-xs` and `--font-size-s` are 8, 10, 12 and 14px.
- `--font-size-m` is 16px.
- `--font-size-l`, `--font-size-xl`, `--font-size-xxl` and `--font-size-xxxl` are 20, 24, 40 and 88px.
- `--font-weight-thin`, `--font-weight-light` and `--font-weight-normal` are 200, 300 and 400.
- `--font-weight-bold` and `--font-weight-heavy` are 500 and 700.

### Grid fractions

- `--gr1` through `--gr12` measure twelfths of the container.
- `--vgr1` through `--vgr12` measure twelfths of the viewport width.

### Control sizes

Each `--input-size-<size>-<metric>` selects a scale step. The lists below follow `xs`, `s`, `m`, `l` and `xl` in order.

- `major-height` for buttons and fields uses `--sp2-5`, `--sp3`, `--sp4`, `--sp5` and `--sp6`.
- `minor-height` for toggles, checkboxes and knobs uses `--sp1-5`, `--sp2`, `--sp2-5`, `--sp3` and `--sp4`.
- `major-padding` uses `--sp1`, `--sp1`, `--sp1-5`, `--sp2` and `--sp2`.
- `minor-padding` uses `--sp0-25` for `xs` and `s`, then `--sp0-5` for the larger sizes.
- `gap` uses `--sp0-25`, `--sp0-5`, `--sp1`, `--sp1` and `--sp1-5`.
- `font-size` uses `--font-size-xs`, `--font-size-s`, `--font-size-m`, `--font-size-m` and `--font-size-l`.

## Settings

### Body type and line height

- `--font-main` defaults to `sans-serif`, `--font-alt` to `--font-main` and `--font-monospace` to `monospace`.
- `--font-size` and `--font-weight` default to `--font-size-m` and `--font-weight-normal`.
- `--line-height` defaults to `--sp2` for single-line controls.
- `--line-height-main`, `--line-height-alt` and `--line-height-monospace` default to `--line-height`.
- `--line-height-prose` defaults to 1.35 for wrapping text. [App typography](app-stylesheet.md#headings-and-code)
  covers headings and code.

### Control edges and states

- `--input-border-size` is 1px. `--input-outline-size` is 2px and `--input-outline-offset` is 0.
- `--input-disabled-opacity` is .6 and `--input-disabled-filter` is `saturate(50%)`.
- Fills use `--input-hover-overlay` (10% gray). Wells use `--input-hover-filter` (`brightness(.96)`).
- `--input-focus-outline` and `--input-focus-border` default to primary 300 and 600 for neutral tones.

## Context

- `.tone-<name>` maps `--tone-0` through `--tone-950` and `--tone-contrast` to one ramp.
- `:root` uses `base`. `.tone-inverse` mirrors it, so `--tone-0` becomes `--color-base-950`.
- `.input-size-<size>` selects six metrics for a subtree. The root defaults to `m`.

```css
.input-size-s {
    --input-major-height: var(--input-size-s-major-height);
    --input-minor-height: var(--input-size-s-minor-height);
    --input-major-padding: var(--input-size-s-major-padding);
    --input-minor-padding: var(--input-size-s-minor-padding);
    --input-gap: var(--input-size-s-gap);
    --input-font-size: var(--input-size-s-font-size);
}
```

## Canvas roles

Canvas roles stay the same across tones. Scheme pairs list light mode first, then dark mode.

### Surfaces and borders

- Pages pair `--surface-base` (base 0) with `--border-base` (base 100).
- Sidebars and code blocks pair `--surface-shade` (base 50) with `--border-shade` (base 100).
- Tracks and wells pair `--surface-deep` (base 100) with `--border-deep` (base 200).
- Popups and menus pair `--surface-raised` (base 0/50) with `--border-raised` (base 100/200).
- `--surface-knob` (base 0/800) stays light in both schemes.
- `--surface-overlay` is black at 10%/20% behind a modal.

### Text and shadows

- `--text-base` (base 950) supplies body text. `--text-subtle` (base 600) supplies secondary text.
- `--text-faint` (base 500) supplies captions and placeholders.
- `--shadow-light`, `--shadow-medium` and `--shadow-heavy` are black at 10%, 20% and 30% in light mode.
  Their dark mode values are 20%, 40% and 60%.
- `--text-shadow-auto` inverts the current text color at 25% opacity when relative RGB is supported.
  The fallback is transparent.

### Translucency

- `--translucency-mix-light`, `--translucency-mix-medium` and `--translucency-mix-heavy` let 15%, 50% and 75%
  of the background show through.
- `--translucency-blur` is 3px. `--translucency-highlight` is white at 50%/16% for the inner rim.

## Tone roles

### Colored tones

- `--tone-text` uses step 600. `--tone-border` also uses 600.
- Chips and callouts pair `--tone-tint` (100) with `--tone-tint-text` (700).
- Solid controls pair `--tone-fill` (500) with `--tone-fill-text` (`--tone-contrast`).
- Gradients run from `--tone-fill-top` (400) to `--tone-fill-bottom` (600). The steps swap in dark mode.
- `--tone-shadow` uses step 800 in light mode and 100 in dark mode.
- `--tone-focus-outline` and `--tone-focus-border` use 300 and 600.

### Neutral overrides

- Both `base` and `inverse` use `--tone-0` for fill and `--tone-950` for fill text.
- Both inherit the tint pair and use the shared input focus settings.
- `base` uses step 950 for text, 400 for borders and `--shadow-medium` for shadows.
- Its gradient runs from 0 to 200 in light mode and 200 to 0 in dark mode.
- `inverse` uses step 0 of the mirrored ramp for text and borders. Its shadow uses 0 in light mode and 500 in dark.
- Its gradient runs from 200 to 0 in light mode and 0 to 200 in dark mode.

### Component colors

- A single-tone component may read a fixed step such as `--color-primary-50`.
- A multi-tone component reads roles or a context step. A new role carries the same meaning across tones.

```css
.Chip {
    background: var(--tone-50);
}
```

## Utilities

- `.color-subtle` and `.color-faint` read canvas text roles. `.color-tone` reads the local `--tone-text`.
- `.text-xxxs` through `.text-xxxl` select type sizes. `.text-thin` through `.text-heavy` select weights.
- `.font-alt` and `.font-monospace` select a face and its line height.
- `.prose` supplies `--line-height-prose` to paragraphs, descriptions, messages and empty notices.
- `.nowrap` truncates a single line with an ellipsis. `.flex-1` through `.flex-12` set flex proportions.
- Optional stylesheet modules include `@nightshadeui/stylesheets/kbd` and `@nightshadeui/stylesheets/transitions`.
