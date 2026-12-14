# @nightshadeui/methodology

Nightshade 3.x conventions for people and coding agents working on application-owned design systems.
The [rules](AGENTS.md) cover shared conventions. The [skill](skills/nightshade/SKILL.md) links to focused references.

## Design system

- The [model](skills/nightshade/references/model.md) describes ownership, principles, token tiers and cascade layers.
- The [token catalog](skills/nightshade/references/tokens.md) lists scales, settings, contexts, roles and defaults.
- The [palette](skills/nightshade/references/palette.md) covers the spec, generator, tone classes and color schemes.
- [Components](skills/nightshade/references/components.md) share variable names, props, states and app defaults.
- [App stylesheets](skills/nightshade/references/app-stylesheet.md) cover CSS entries, typography and shared styles.
- [Shared design systems](skills/nightshade/references/shared-system.md) cover package exports, wrappers and docs.

## Patterns

- [Field labels](skills/nightshade/references/field-labels.md) pair text and hints with toggles and checkboxes.
- [Radio buttons](skills/nightshade/references/radio-buttons.md) share one selected value.
- [Selectable button groups](skills/nightshade/references/selectable-button-groups.md) support one or more selections.
- [Confirmation dialogs](skills/nightshade/references/confirmation-dialogs.md) handle dismissal and keyboard focus.
- The [message composer](skills/nightshade/references/message-composer.md) groups a textarea and form actions.

## Installation

A local install or update at the project root refreshes the managed files when the package changes.
Checked-in copies make the same conventions available to agents before dependency installation.

```sh
npm i --save-dev @nightshadeui/methodology
npm update @nightshadeui/methodology
```

- The install hook skips CI, global installs and environments with `NIGHTSHADE_METHODOLOGY_SKIP=1`.
- `sync` also works when the package manager skips install scripts.
- Updates replace the block between `<!-- nightshade-methodology:begin -->` and `<!-- nightshade-methodology:end -->`.
- Older `[Nightshade] Follow …` pointers upgrade in place. Local text outside the block and Flexent rules stay intact.

## Managed files

- `AGENTS.md` and `.github/copilot-instructions.md` contain the rules with relative skill links.
- `.agents/nightshade/RULES.md` contains the standalone rules.
- `.agents/skills/nightshade/` contains the [Agent Skill](https://agentskills.io), references and token checker.
- `.claude/rules/nightshade.md` contains the Claude Code rules. `.claude/skills/nightshade` links to the skill
  or holds a refreshed copy where symlinks are unavailable.
- `.cursor/rules/nightshade.mdc` contains the always-on Cursor rule.
- A missing `CLAUDE.md` receives `@AGENTS.md`. `GEMINI.md` imports `AGENTS.md` and retains an existing import.

## Commands

```sh
npx nightshade-methodology sync [root]
npx nightshade-methodology check [root]
npx nightshade-methodology tokens [dir…]
```

- `sync` installs or refreshes the rules and skill.
- `check` exits with status 1 when files are missing or stale.
- `tokens` checks CSS, SCSS and Vue style blocks for variable names, fallbacks, legacy tokens, units,
  border arithmetic, `light-dark()` placement and component `@layer` declarations.
- The checker skips generated `palette.css`. Direct ramp references depend on whether a component supports
  multiple tones, so they remain a review question.

## Other installations

- A plugin installs the skill for one person. The npm package adds the methodology to the project.
- Claude Code supports the marketplace and plugin commands below.
- Cursor's plugin installer accepts the GitHub repository `NightshadeUI/nightshade` and includes `rules/nightshade.mdc`.
- Claude.ai and Claude Desktop accept the standalone rules as project instructions and a zipped
  `skills/nightshade` directory under Settings → Capabilities → Skills.

```text
/plugin marketplace add NightshadeUI/nightshade
/plugin install nightshade@nightshade
```
