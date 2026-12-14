# Shared design systems

A shared package owns the styles and controls common to several apps. Each app owns its pages and state.

## Public styles

- The [CSS entry](app-stylesheet.md) exports the generated palette, typography and role overrides in one layer.
- A CSS-only workspace can expose that entry at `.`. A package with JavaScript exports can expose it at `./css`.
- The package declares its stylesheet dependency and uses `@nightshadeui/cli` as a development dependency.
- The [palette spec](palette.md) defines shared tones for plans, environments or statuses.

```css
@layer nightshade, nightshade-docs, nightshade-components, acme;

@import '@acme/design/css';
```

## Shared overrides

- Scales, settings and canvas roles resolve at the root. A surface and its border change together.
- [Tone overrides](model.md#roles) resolve on each affected context.

```css
:root {
    --sp: 8px;
    --radius-m: 6px;
    --font-size-m: 15px;
    --surface-deep: var(--color-base-200);
    --border-deep: var(--color-base-300);
}
```

## Controls

- The package can export shared [defaults](components.md#app-wide-defaults) for the app to provide at its root.
- A single-root Vue wrapper passes the caller's label and events to its button through attribute fallthrough.
- Custom controls own their variables. For example, `.AcmeAction` initializes `--AcmeAction-*`.

```vue
<template>
    <Btn round />
</template>
```

## Documentation site

- `@nightshadeui/docs` supplies a VitePress theme with live references for variables, palettes, tones and scales.
- The site imports the same CSS as consuming apps and registers the documented components.
- `themeConfig.variableGroups` lists public tokens.
