# Recipe: growing your own system

Build a shared package when several apps need the same palette, tokens and controls.

## 1. Start from a palette spec

- Tune the hues and curves in the Palette Studio or edit the spec directly.
- Keep the spec in version control as the source of the system's colors.

```bash
npx nightshade palette -f src/main/stylesheets/palette.json -o src/main/stylesheets/palette.css
```

## 2. Tune the scales

Set the grid, radius and type defaults in the system's layer.

```css
:root {
    --sp: 8px;
    --radius-m: 6px;
    --font-size-m: 15px;
    --font-main: "Inter", sans-serif;
    --font-alt: "Fraunces", serif;
}
```

## 3. Reassign roles

- Override canvas roles at the root for every component that uses them.
- Override tone roles on the relevant contexts. [Tone contexts](../model.md#roles)

```css
:root {
    --surface-deep: var(--color-base-200);
    --border-deep: var(--color-base-300);
}
```

## 4. Add tones for your domain

Add a ramp for a plan, environment or status and regenerate its tone class. [Adding a tone](../palette.md#adding-a-tone)

## 5. Wrap, map or replace components

Use a wrapper to supply common props. For a new control or a third-party library,
see the [component grammar and mapping examples](../components.md).

```vue
<template>
    <Btn
        v-bind="$attrs"
        round />
</template>
```

For a custom action, declare its `--AcmeAction-*` variables on `.AcmeAction`.

## 6. Ship it as a package

- Publish one CSS entry with the palette, typography and role overrides in your own layer.
- Have consumers import this entry from your package. See the [app stylesheet recipe](app-stylesheet.md)
  for the files and a consumer entry, and the [cascade guide](../model.md#cascade-layers) for Vite setup.

Export any shared `$nightshade.defaults` and have the app provide them at its root.

## 7. Give it a site

- Use `@nightshadeui/docs` for a VitePress theme with live references for variables, palette, tones and scales.
- Import the same system CSS the apps use.
- Register the documented components and list public tokens in `themeConfig.variableGroups`.
