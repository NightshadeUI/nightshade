# Palette

- The app owns the palette spec and generated `palette.css`. Both files live together in version control.
- The [CSS entry](app-stylesheet.md) imports the generated file alongside `@nightshadeui/stylesheets`.
- The starter palette is available at `@nightshadeui/stylesheets/palette.css`.

## Spec

- `lightnessCurve`, `chromaCurve` and `ramps` are optional. An empty object selects all defaults.
- The starter ramps are `base`, `primary`, `secondary`, `success`, `warning` and `danger`.
- A custom list replaces the starter set. The styles depend on `base` and `primary` by name.

```json
{
    "lightnessCurve": [1, 0.98, 0.94, 0.88, 0.8, 0.72, 0.64, 0.56, 0.48, 0.42, 0.36, 0.32],
    "chromaCurve": [0.01, 0.02, 0.03, 0.06, 0.09, 0.12, 0.12, 0.09, 0.06, 0.03, 0.02, 0.01],
    "ramps": [
        { "name": "base", "hue": 320, "chroma": 0.2, "lightness": 1 },
        { "name": "primary", "hue": 340, "chroma": 1.2, "lightness": 1 },
        { "name": "pro", "hue": 290, "chroma": 1, "lightness": 1 }
    ]
}
```

### Ramps and curves

- Each ramp has a unique lowercase kebab-case `name`. The styles reserve `inverse` for mirrored `base`.
- `hue` is the OKLCH hue in degrees from 0 to 360.
- `chroma` and `lightness` are nonnegative multipliers. A multiplier of 1 preserves the curve and 0 chroma gives gray.
- Each curve has twelve values, one for each step from 0 to 950.
- A ramp can supply its own `lightnessCurve` or `chromaCurve` in place of the shared curve. Multipliers still apply.

## Generation

- The Palette Studio exports the spec and CSS. The CLI generates the same CSS from a saved spec.
- `-f` or `--file` reads the spec from a file, with `-` for stdin. Without a file the CLI uses defaults.
- `-o` or `--output` selects a file instead of stdout.
- `-s` or `--selector` sets the ramp selector, which defaults to `:root`.
- `--raw` emits bare declarations without a selector or tone classes.

```sh
npm i -D @nightshadeui/cli
npx nightshade palette -f src/main/stylesheets/palette.json -o src/main/stylesheets/palette.css
```

### TypeScript API

- `PaletteSpecSchema` decodes external data such as file contents, storage and clipboard input.
- The generator checks curve lengths and required, duplicate and reserved names.
- `generateRampSteps(ramp, spec)` supplies the light-scheme values for swatches.

```ts
import { generatePaletteCss, PaletteSpecSchema } from '@nightshadeui/palette-generator';

const spec = PaletteSpecSchema.decode(JSON.parse(text));
const css = generatePaletteCss(spec, ':root');
```

## Generated tones

- The example's `pro` ramp produces `--color-pro-0` through `--color-pro-950` and `--color-pro-contrast`.
- `.tone-pro` maps the local `--tone-*` steps and contrast to that ramp. Existing roles resolve against it.
- A `tone` prop selects a tone for one control. A context class supplies it to a region.

```vue
<section class="tone-pro">
    <span class="color-tone">Pro plan</span>
    <Btn type="button" label="Compare plans" />
</section>
<Btn type="button" tone="pro" label="Upgrade" />
```

## Color schemes and contrast

- Dark mode reads the light ramp in reverse. Step 0 stays at the canvas end in both schemes.
- `light-dark()` carries differing values. The browser selects the active scheme.
- The contrast token selects black or white from step 500's lightness and chroma in each scheme.
- Gradients and transparency change the rendered fill. Contrast checks cover the actual background in both schemes.
- A ramp's `chroma` changes its intensity. Low chroma (0.1–0.3) keeps `base` close to neutral as its hue changes.
- Lower `lightness` darkens a ramp. The last steps of `lightnessCurve` affect the canvas end in dark mode.
