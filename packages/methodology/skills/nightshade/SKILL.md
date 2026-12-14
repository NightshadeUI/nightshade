---
name: nightshade
description: Nightshade 3.x conventions for design systems, CSS tokens, palettes, Vue controls and interaction patterns.
---

# Nightshade methodology

## Scope and ownership

- The task sets the scope. Project conventions govern the design system, state and component ownership.
- The [system model](references/model.md) describes the seed, token tiers, local overrides and cascade layers.
- [App stylesheets](references/app-stylesheet.md) cover the CSS entry, typography and shared stylesheet workspaces.
- [Shared design systems](references/shared-system.md) cover package exports, control wrappers and documentation sites.

## Styles and controls

- The [token catalog](references/tokens.md) lists scales, settings, contexts, roles and utilities with their defaults.
- The [palette](references/palette.md) defines ramps, tone classes, light and dark schemes and generator options.
- The [component grammar](references/components.md) covers scoped CSS, control props, registration and app defaults.

## Patterns

- [Field labels](references/field-labels.md) pair a clickable label with a toggle or checkbox and an optional hint.
- [Radio buttons](references/radio-buttons.md) share a group name and derive checked states from one selected ID.
- [Selectable button groups](references/selectable-button-groups.md) support one selection or independent toggles.
- [Confirmation dialogs](references/confirmation-dialogs.md) anchor a popup and manage dismissal and keyboard focus.
- The [message composer](references/message-composer.md) combines a textarea and form actions inside one frame.

## Change checks

- The token checker scans CSS, SCSS and Vue styles in the given directories or the current directory by default.
- The standalone skill includes the same checker at `scripts/check-tokens.mjs`.

```sh
npx nightshade-methodology tokens src
```

- A fixed ramp such as `--color-primary-600` stays primary under `.tone-danger`. Multi-tone controls follow the context.
- Repeated per-tone rules, competing scales and near-identical controls can point to a missing shared role or prop.
- Palette changes affect generated CSS and the contrast of rendered text, fills and focus indicators in both schemes.
