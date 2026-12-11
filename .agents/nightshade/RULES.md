<!-- Managed by @nightshadeui/methodology: `npx nightshade-methodology sync` rewrites this file. -->

# Nightshade methodology

Follow the design system the app uses. If the app builds directly on Nightshade,
it owns its palette, styles and components. If it uses a shared system such as
`@acme/design`, import from that package and follow its public API.
Keep product-specific changes in the app. Propose reusable additions to the shared system.

## Tokens and context

- Trace a value through its dependencies. Color can flow from a scale through
  context and a role to a component variable. Sizes go from scale to context to component.
  Dependencies point toward the underlying values. For example, a setting can use a scale
  step, and a tone role can use a canvas role.
- Set scales, settings and canvas roles at `:root` in the system's layer.
  Canvas roles describe the page. Pair each surface level with its border,
  such as `--surface-deep` with `--border-deep`. A solid control uses `--tone-fill`.
  Shadow roles supply the color. The component supplies the offsets, blur and spread.
- Use `.tone-<name>` and `.input-size-<xs|s|m|l|xl>` to set the tone or size
  of a subtree. The root defaults are `base` and `m`. Tone roles are declared
  again on each tone context. Override them on the contexts the change should affect.
- Use an existing role when it names the intended use. A multi-tone control can also
  read the context ramp (`--tone-200`). A component designed for one specific ramp
  can read it directly (`--color-primary-200`). Keep `light-dark()` in the palette and roles.
- Give roles at least two words and omit type suffixes. Add a tone role only if
  it has a meaning across tones. Apply the same test across levels for a canvas role.

## Palette

Keep the palette spec and its generated `palette.css` together in version control.
Import the generated file alongside `@nightshadeui/stylesheets`. The package also
ships a starter palette for prototypes. A custom ramp list must include `base` and
`primary`. Add a tone by adding a ramp and regenerating its class with the palette CLI.
Check the foreground and background together in both schemes.

## Size and type

- Use the `--sp*` spacing scale and the `--font-size-*` type scale.
  Nightshade uses pixel-based type steps and reserves `em` and `rem` for letter spacing.
- Size single-line controls as border boxes using `--input-major-height`.
  Use the minor height for companions and the size context for padding and gap.
  Apply the padding as defined. Derive a round control's radius from half its height.
- Controls inherit the body line height (by default `--sp2`). Use
  `--line-height-prose` for running text. In the system's layer, give headings
  and `pre` their own size and unitless line height. Scope inline code sizing
  to prose so component labels can keep their own size.

## Components

- Initialize `--<Component>-*` variables on the root class and read them without
  per-use fallbacks. A role name holds a color (`--Btn-shadow`), a property name
  holds the full value (`--Btn-box-shadow`), and a metric holds a length
  (`--Btn-size`). Put a part before its role or property (`--Slider-track-background`).
  Omit `-color` and `-surface` suffixes. These variables are implementation details.
- Use PascalCase for root and part classes (`Btn`, `Label`). Prefix modifiers
  and states with the component name (`Btn-flat`, `Toggle-forceFocus`).
- Use the shared props that apply to the control: `tone`, `size`, `flat`, `outline`,
  `ghost`, `round`, `translucent`, `disabled` and `force*`. In the standard controls,
  an explicit prop takes precedence over `$nightshade.defaults`. When neither
  supplies a tone or size, omit its class so the control inherits the region's context.
- Use the shared disabled and hover settings (overlay for fills, filter for wells).
  Use the tone's focus roles with `:focus-visible`, or `:focus-within` on a field
  wrapper. In a group of ghost controls, drop `ghost` on the selected item.
  Keep `outline` a stable visual choice so selection preserves border geometry.

## Cascade layers

Declare the layer order before imports in the system's CSS entry. Start with
`nightshade`, `nightshade-docs`, `nightshade-components`, then list wrapped
libraries and the system's layer. Put the same order first in the app's HTML head,
before styles can load in a different order. For sites such as VitePress,
use `cssLayerOrder()` from `nightshade/vite`.

Keep system styles in their layers. Use `cssLayer()` before `vue()` to place Vue
component styles in the library's layer. Keep layer declarations out of components.
An app can leave its own component CSS unlayered. Order broad resets according
to what they should override. A reset that supplies defaults belongs before the
components it targets.

## Checks and references

After editing CSS, run `npx nightshade-methodology tokens <dir>…` on the affected
directories. The `nightshade` skill includes the token catalog, palette commands
and component examples.
