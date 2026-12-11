# Token catalog

Nightshade's public tokens and their defaults, grouped by tier. Each section shows
where the value is declared and which elements inherit it.

## Scales

Enumerable ladders, in `scales/`. Single values live in `settings/`, below.

### Color ramps

- The generator writes one ramp per spec entry into the app's `palette.css`.
- Include `base` and `primary`. The starter spec also supplies `secondary`, `tertiary`, `success`, `warning` and
  `danger`.

| Variable | Meaning |
|----------|---------|
| `--color-<ramp>-<step>` | step `0`, `50`, `100`, `200` … `900`, `950`; `0` is the canvas end in both schemes |
| `--color-<ramp>-contrast` | black or white, selected for step 500 by a lightness and chroma threshold in each scheme |

Single-tone components may read these directly. Multi-tone components read them through roles and the context ramp, so that they follow `.tone-*`.

### Spacing

- `--sp` defaults to 8px. Override it at the root to resize lengths derived from the grid.
- Steps include `--sp0-25`, `--sp0-5`, `--sp1`, `--sp1-5`, `--sp2`, `--sp2-5`, then integers through `--sp10` and
  every fourth step from `--sp12` to `--sp100`.

### Radius

`--radius-m` (4px), `--radius-s` (half), `--radius-l` (double). Round controls don't use these.

### Type

| Variable | Default |
|----------|---------|
| `--font-size-m` | 16px |
| `--font-size-xxxs`, `-xxs`, `-xs`, `-s` | 8, 10, 12, 14px |
| `--font-size-l`, `-xl`, `-xxl`, `-xxxl` | 20, 24, 40, 88px |
| `--font-weight-thin|light|normal|bold|heavy` | 200, 300, 400, 500, 700 |

### Grid fractions

`--gr1` … `--gr12`: twelfths of the container. `--vgr1` … `--vgr12`: twelfths of the viewport width.

### Control sizes

One row per size, `xs`, `s`, `m`, `l`, `xl`:

| Metric | xs | s | m | l | xl |
|--------|----|---|---|---|----|
| `major-height` | `--sp2-5` | `--sp3` | `--sp4` | `--sp5` | `--sp6` |
| `minor-height` | `--sp1-5` | `--sp2` | `--sp2-5` | `--sp3` | `--sp4` |
| `major-padding` | `--sp1` | `--sp1` | `--sp1-5` | `--sp2` | `--sp2` |
| `minor-padding` | `--sp0-25` | `--sp0-25` | `--sp0-5` | `--sp0-5` | `--sp0-5` |
| `gap` | `--sp0-25` | `--sp0-5` | `--sp1` | `--sp1` | `--sp1-5` |
| `font-size` | `xs` | `s` | `m` | `m` | `l` |

Stored as `--input-size-<size>-<metric>`. *Major* is the control itself (button, text field); *minor* is an element inside or beside it (toggle, checkbox, knob).

## Settings

Single values, in `settings/`. Same tier as the scales; some pick a step of one.

### Type

| Variable | Default |
|----------|---------|
| `--font-main`, `--font-alt`, `--font-monospace` | `sans-serif`, `--font-main`, `monospace` |
| `--font-size`, `--font-weight` | `--font-size-m`, `--font-weight-normal` (the body text) |
| `--line-height` | `--sp2` |
| `--line-height-main|alt|monospace` | `--line-height`; set one where a face needs its own |
| `--line-height-prose` | `1.35`, a ratio, for running text (`.prose`) |

- Map prose headings (`h1`–`h6`) to `--font-size-*` in the system layer. Set a unitless line height and apply the heading
  ladder app-wide.
- Give `pre` a size step and unitless line height app-wide. Size inline `code` inside running text, such as `p >
  code`. [Cascade layers](model.md#cascade-layers)

### Controls

Fixed for every size: `--input-border-size` (1px), `--input-outline-size` (2px), `--input-outline-offset` (0).

- Disabled controls use `--input-disabled-opacity` (.6) and `--input-disabled-filter` (`saturate(50%)`).
- Fills use `--input-hover-overlay` (10% grey). Wells use `--input-hover-filter` (`brightness(.96)`).
- Neutral focus uses `--input-focus-outline` and `--input-focus-border` (primary 300 and 600). Change these settings
  for a different accent.

## Context

### Tone

| Variable | Set by |
|----------|--------|
| `--tone-0` … `--tone-950` | `.tone-<tone>`: the steps of that tone's ramp |
| `--tone-contrast` | `.tone-<tone>`: that ramp's contrast color |

`:root` is `base`. `.tone-inverse` is `base` mirrored (`--tone-0` is `--color-base-950`). Every other ramp gets its class from the generator.

### Size

`.input-size-<size>` sets `--input-major-height`, `--input-minor-height`, `--input-major-padding`, `--input-minor-padding`, `--input-gap` and `--input-font-size` from that row. `:root` is `m`.

## Roles

### Canvas roles

The page, read from the base ramp. A tone context never changes them.

| Role | Default | Use |
|------|---------|-----|
| `--surface-base` / `--border-base` | base 0 / 100 | the page, and dividers on it |
| `--surface-shade` / `--border-shade` | base 50 / 100 | a region inside the page: a sidebar, a code block |
| `--surface-deep` / `--border-deep` | base 100 / 200 | a well inside that: tracks, toggles, tool strips |
| `--surface-raised` / `--border-raised` | base 0 / 100 (dark: 50 / 200) | something that floats above the page: a popup, a menu, a tooltip |
| `--surface-knob` | base 0 (dark: 800) | the moving part of a control: a toggle or slider knob, light in both schemes |
| `--surface-overlay` | a 10% / 20% black | the scrim under a modal |
| `--text-base` | base 950 | body text |
| `--text-subtle` | base 600 | secondary text |
| `--text-faint` | base 500 | hints, captions, placeholders |
| `--shadow-light|medium|heavy` | black at 10/20/30% (dark: 20/40/60%) | reference colors for shadow geometry |
| `--text-shadow-auto` | inverted current text color at 25% when relative RGB is supported, otherwise transparent | shadow color for text over a fill |
| `--translucency-mix-light|medium|heavy` | 15%, 50%, 75% | how much background shows through |
| `--translucency-blur` | 3px | backdrop blur |
| `--translucency-highlight` | white at 50% / 16% | the inner rim light |

A surface pairs with the border of the same level: a divider on `--surface-shade` is `--border-shade`.

### Tone roles

Stated once against the context ramp; read them inside any `.tone-*` context.

| Role | Step | `base` override |
|------|------|---------------------------|
| `--tone-text` | 600 | 900 |
| `--tone-tint` | 100 | — |
| `--tone-tint-text` | 700 | — |
| `--tone-fill` | 500 | 100 |
| `--tone-fill-top` / `-bottom` | 400 / 600 (mirrored in dark) | 0 / 200 |
| `--tone-fill-text` | contrast | 950 |
| `--tone-border` | 600 | 400 |
| `--tone-shadow` | 800 (dark: 100) | `--shadow-medium` |
| `--tone-focus-outline` | 300 | `--input-focus-outline` |
| `--tone-focus-border` | 600 | `--input-focus-border` |

The inverse context has its own overrides. For example, its fill is `--tone-0`,
which maps to `--color-base-950`.

Tint is a soft background paired with tint text (chips, badges, callouts). Fill is a control's solid face, with `--tone-fill-text` on it. Top and bottom are the ends of a filled control's gradient.

### When nothing fits

- A single-tone component can read the named ramp step, such as `--color-primary-50`.
- A multi-tone component reads the current context. Add a role when it has meaning across tones.

```css
.Chip {
    background: var(--tone-50);
}
```

## Utilities

- Text color: `.color-subtle`, `.color-faint`, `.color-tone`. Pair `.color-tone` with a `.tone-*` context for
  `--tone-text`.
- Typography: `.text-xxxs` … `.text-xxxl`, `.text-thin|light|normal|bold|heavy`, `.font-alt`, `.font-monospace`,
  `.prose`.
- Body leading fits a single line to the `--sp` grid. Give multiline text an appropriate line height. Apply
  `.prose` to a paragraph, message, or group of descriptions to inherit `--line-height-prose`.
- Layout: `.nowrap`, `.flex-1` … `.flex-12`.
- Optional stylesheet modules: `@nightshadeui/stylesheets/kbd` and `@nightshadeui/stylesheets/transitions`.
