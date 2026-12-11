# Recipe: growing your own system

Build a shared package when several apps need the same palette, tokens and controls.

## 1. Start from a palette spec

Tune the hues and curves (the Palette Studio on the Nightshade website helps), and keep the spec in the repository as the only source of your colors.

```bash
npx nightshade palette -f design/palette.json -o src/styles/palette.css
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

## 3. Reassign roles, not components

Change a canvas role at the root to update every component that uses it.
For a tone role, apply the override on the relevant [tone contexts](../model.md#roles).

```css
:root {
    --surface-deep: var(--color-base-200);
    --border-deep: var(--color-base-300);
}
```

## 4. Add tones for your domain

Plans, environments, statuses: if the product has a color vocabulary, make each word a tone by adding a ramp to the spec and regenerating. See [palette.md](../palette.md#adding-a-tone).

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

Publish a CSS entry that imports the palette, typography and role overrides in
your own layer. Consumers import this entry from your package.
See [cascade layers](../model.md#cascade-layers) for the corresponding Vite and HTML setup.

```css
@layer nightshade, nightshade-docs, nightshade-components, acme;

@import 'nightshade/css';
@import './palette.css' layer(acme);
@import './type.css' layer(acme);
@import './roles.css' layer(acme);
```

```css
/* type.css — yours, in your layer. Line-heights are ratios. */
h1 { font-size: var(--font-size-xxxl); line-height: 1.2; }
h2 { font-size: var(--font-size-xxl);  line-height: 1.2; }

pre { font-size: var(--font-size-xs); line-height: 1.5; }
:is(p, li, td, th) > code { font-size: var(--font-size-s); }
```

Export any shared `$nightshade.defaults` and have the app provide them at its root.

## 7. Give it a site

`@nightshadeui/docs` supplies a VitePress theme with live references for the
system's variables, palette, tones and scales. Import the same system CSS the
apps use, register the components you document, and list the public tokens in
`themeConfig.variableGroups`.
