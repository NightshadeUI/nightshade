---
title: Typography
---

# Typography

<p class="Lead">Three families, a type scale in simple pixels, and two line heights: one for the app, one for prose.</p>

## Families

| Variable | Default | Use |
|----------|---------|-----|
| `--font-main` | `sans-serif` | everything |
| `--font-alt` | `--font-main` | display text and headings, if your system has a second voice |
| `--font-monospace` | `monospace` | code |

This site sets them to Source Sans 3, Fraunces and Source Code Pro.

## Size scale

Nightshade supplies a pixel-based type scale. Its default body size is
`--font-size-m`. This site uses `--font-size-xxxl` for `h1`. Set heading
sizes and unitless line heights in your system's layer so multi-line titles
have room between lines.

Code is the same. Nightshade sets the monospace face on `pre` and `code`, not their size. Map code blocks for the whole app, and inline code inside running text only: a bare `code` rule in your layer would beat the `<code>` labels that components in lower layers draw.

```css
pre { font-size: var(--font-size-xs); line-height: 1.5; }
:is(p, li, td, th) > code { font-size: var(--font-size-s); }
```

<TypeScale />

```css
h1 { font-size: var(--font-size-xxxl); line-height: 1.2; } /* 88px */
h2 { font-size: var(--font-size-xxl);  line-height: 1.2; } /* 40px */
```

## Weights and leading

| Variable | Default |
|----------|---------|
| `--font-weight-thin` | 200 |
| `--font-weight-light` | 300 |
| `--font-weight-normal` | 400 |
| `--font-weight-bold` | 500 |
| `--font-weight-heavy` | 700 |
| `--line-height` | `--sp2` |
| `--line-height-main`, `-alt`, `-monospace` | `--line-height` |
| `--line-height-prose` | `1.5` |

`--font-weight-bold` is 500, not 700: on screens, medium usually reads as bold without shouting. Set it to what your typeface needs.

`--line-height` is `--sp2`: one line of a single-line control. The page sets it and everything inherits it, so application components don't fight an irregular line height to fit the grid. Don't set `line-height` to a spacing step. Running text reads `--line-height-prose` (a ratio, `1.5`), or takes the `.prose` class. Headings are the app's: map the tags, with a display ratio, not `--line-height-prose`.

```css
.Article {
    line-height: var(--line-height-prose);
}
```

A single-line box (a button, a link in a list, a row) sets its height and no vertical padding. Size adjusts the height and the padding; leave line-height inherited.

Nightshade reserves `em` and `rem` for letter spacing. Its pixel-based type
steps stay fixed when a reader changes the browser’s default font size.

## Utilities

`.text-xxxs` to `.text-xxxl` set the size, `.text-thin` to `.text-heavy` the weight, and `.font-alt` and `.font-monospace` the family and its line height. `.prose` applies `line-height: var(--line-height-prose)`. `.color-subtle` and `.color-faint` apply the canvas text roles.
