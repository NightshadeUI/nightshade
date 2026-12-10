---
name: nightshade
description: >-
  Apply Nightshade design-system conventions when styling components, choosing tokens,
  changing palettes or tones, auditing CSS, or migrating a Nightshade project from 2.x.
---

# Nightshade methodology

Start with the app's design-system package, its project rules and a nearby component.
Find the CSS entry and palette spec before changing a shared value. For an app
that uses a packaged design system, follow that package's tokens and public API.

| Task | Reference |
|------|-----------|
| Decide where a change belongs or order CSS layers | [The model](references/model.md) |
| Look up a token, its default or the context that supplies it | [Token catalog](references/tokens.md) |
| Generate a palette or tune a ramp | [Palette](references/palette.md) |
| Write a control, adapt a library or set app-wide defaults | [Components](references/components.md) |
| Publish an application-owned design system | [Growing your own](references/recipes/growing.md) |
| Migrate a 2.x project | [Migration guide](references/migration.md) |

## Checking changes

Run `npx nightshade-methodology tokens <dir>…` on the affected directories.
The bundled checker also runs directly with `node <skill-dir>/scripts/check-tokens.mjs`.
With no directory argument it scans the working directory.

During a CSS audit, check what the script cannot infer. For example, a button that
accepts a tone and reads `--color-primary-600` keeps that color inside `.tone-danger`.
Also look for duplicated per-tone rules, a second spacing scale, and components
copied to change one value. Report where each issue affects callers.

After changing a palette spec, regenerate the CSS and check actual text, fills
and focus indicators together in both color schemes.
