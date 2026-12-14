# App stylesheets

## One app

- The app imports `src/main/stylesheets/index.css` once at startup.
- The [layer order](model.md#cascade-layers) appears before CSS imports and first in the HTML head.
- The [palette spec](palette.md) and generated `palette.css` live beside the entry.
- A prototype can import `@nightshadeui/stylesheets/palette.css` in place of its own palette.

```css
/* src/main/stylesheets/index.css */
@layer nightshade, nightshade-docs, nightshade-components, acme;

@import '@nightshadeui/stylesheets';
@import './palette.css' layer(acme);
```

```html
<style>@layer nightshade, nightshade-docs, nightshade-components, acme;</style>
```

## Shared stylesheet workspace

- A storefront and an editor can share one palette, type scale and set of roles.
- The workspace exports `./src/main/index.css` as its `.` entry. This example uses the `nightshade` umbrella.
- Each app loads the font faces it needs and imports its own page styles after the shared entry.

```css
/* frontend/stylesheets/src/main/index.css */
@layer nightshade, nightshade-docs, nightshade-components, acme;

@import 'nightshade/css';
@import './palette.css' layer(acme);
@import './variables.css' layer(acme);
@import './type.css' layer(acme);
```

```css
/* frontend/storefront/src/main/stylesheets/index.css */
@layer nightshade, nightshade-docs, nightshade-components, acme;

@import '@acme/stylesheets';
@import './storefront.css' layer(acme);
```

## Scale and type settings

- Root overrides apply to every consumer of the workspace.
- Single-line controls inherit the grid line height. Running text uses `.prose`.

```css
/* variables.css */
:root {
    --font-main: "Jost", Helvetica, Arial, sans-serif;
    --font-alt: "Cormorant Garamond", Georgia, serif;
    --font-size-m: 16px;
    --font-size-xxl: 48px;
}
```

## Headings and code

- `h1`–`h6` represent the hierarchy of documents and articles.
- App titles and panel headers have their own component or role class, such as `.SectionTitle`.
- Headings and `pre` have their own size and unitless line height. Inline code sizing is scoped to prose.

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
