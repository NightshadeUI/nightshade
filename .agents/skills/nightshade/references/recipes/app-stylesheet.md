# An app stylesheet

## One app, one entry

For an app with its own palette, these two imports are enough. Put the layer order first in the CSS entry and in
the app's HTML head so that loading a component first produces the same cascade. Import this entry once at startup.

```css
/* src/main/stylesheets/index.css */
@layer nightshade, nightshade-docs, nightshade-components, acme;

@import '@nightshadeui/stylesheets';
@import './palette.css' layer(acme);
```

```html
<style>@layer nightshade, nightshade-docs, nightshade-components, acme;</style>
```

Start with the two ramps the styles read by name. This example takes the neutral and primary ramps from Parametricum
Store and uses the generator’s default curves.

```json
{
    "ramps": [
        { "name": "base", "hue": 280, "chroma": 0.2, "lightness": 1 },
        { "name": "primary", "hue": 20, "chroma": 1.2, "lightness": 1 }
    ]
}
```

Save this as `src/main/stylesheets/palette.json`. With `@nightshadeui/cli` installed, run the command from the app root
and commit both files. A prototype can use `@nightshadeui/stylesheets/palette.css` for the second import.
[Palette spec and generator](../palette.md)

```sh
npx nightshade palette -f src/main/stylesheets/palette.json -o src/main/stylesheets/palette.css
```

## A shared stylesheet package

Parametricum Store's storefront and editor import one stylesheet workspace. Its entry brings in Nightshade, the
generated palette, root overrides and typography. Each app imports its own page styles afterwards.
Here is a minimal version of that layout for an app using the `nightshade` umbrella.

```css
/* frontend/stylesheets/src/main/index.css */
@layer nightshade, nightshade-docs, nightshade-components, acme;

@import 'nightshade/css';
@import './palette.css' layer(acme);
@import './variables.css' layer(acme);
@import './type.css' layer(acme);
```

Put only shared design decisions in `variables.css`. These font families and size choices come from the store;
the app loads the font faces it chooses. Single-line controls inherit Nightshade's grid leading.

```css
/* variables.css */
:root {
    --font-main: "Jost", Helvetica, Arial, sans-serif;
    --font-alt: "Cormorant Garamond", Georgia, serif;
    --font-size-m: 16px;
    --font-size-xxl: 48px;
}
```

Use `h1`–`h6` for the sections of an article or document. For application titles and headers,
define a component such as `SectionTitle.vue` or a role class such as `.SectionTitle`.
Give it the size, weight and spacing the panel needs. Apply `.prose` to running text.

```css
/* type.css */
.Article h2 {
    font-family: var(--font-alt);
    font-size: var(--font-size-xxl);
    font-weight: var(--font-weight-normal);
    line-height: 1.2;
}

.SectionTitle {
    font: 400 var(--font-size-xl) / 1.15 var(--font-alt);
    color: var(--text-base);
}

pre {
    font-size: var(--font-size-xs);
    line-height: var(--line-height-prose);
}

:is(p, li, td, th) > code {
    font-size: var(--font-size-s);
}
```

Give the workspace a name such as `@acme/stylesheets`, export `"./src/main/index.css"` as its `"."` entry, and declare
`nightshade` as its dependency. Install `@nightshadeui/cli` as a development dependency for the palette command.
An app that depends on the workspace can then use this entry with the same layer order in its HTML head.

```css
/* frontend/storefront/src/main/stylesheets/index.css */
@layer nightshade, nightshade-docs, nightshade-components, acme;

@import '@acme/stylesheets';
@import './storefront.css' layer(acme);
```
