---
name: nightshade
description: >-
  Apply Nightshade 3.x design-system conventions when styling components,
  choosing tokens, changing palettes or tones, or auditing CSS.
---

# Nightshade methodology

- Read the app's design-system rules and a nearby component.
- Follow project conventions for state, services and component ownership when composing controls.
- Find the CSS entry and palette spec before changing a shared value.
- For a packaged design system, follow that package's tokens and public API.

| Task | Reference |
|------|-----------|
| Decide where a change belongs or order CSS layers | [The model](references/model.md) |
| Look up a token, its default or the context that supplies it | [Token catalog](references/tokens.md) |
| Generate a palette or tune a ramp | [Palette](references/palette.md) |
| Write a control, adapt a library or set app-wide defaults | [Components](references/components.md) |
| Combine a control with a label, submit a message or group mutually exclusive buttons | [Control compositions](references/compositions.md) |
| Start an app stylesheet or share one palette and type scale across apps | [App stylesheets](references/recipes/app-stylesheet.md) |
| Publish an application-owned design system | [Growing your own](references/recipes/growing.md) |

## Checking changes

- Run the token checker on the affected directories. With no arguments it scans the working directory.

```sh
npx nightshade-methodology tokens src
```

- To run the bundled script directly, use `node <skill-dir>/scripts/check-tokens.mjs`.
- Check multi-tone controls for fixed ramp references. A button reading `--color-primary-600` keeps that color
  inside `.tone-danger`.
- Look for duplicated per-tone rules, competing spacing scales and components copied to change one value. Identify
  the affected callers.
- After editing a palette spec, regenerate the CSS. Check text, fills and focus indicators together in both schemes.
