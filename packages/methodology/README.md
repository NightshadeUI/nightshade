# @nightshadeui/methodology

How design systems grown from Nightshade are built, written for people and for coding agents.

The Nightshade 3.x methodology covers token tiers, roles, palettes,
component variables and app-wide defaults. The recipes show how to use
them in your own design system.

## Install

```sh
npm i --save-dev @nightshadeui/methodology
npm update @nightshadeui/methodology
```

Install the package at the project root. A local npm install or update runs its install hook and refreshes the
following files when the installed package changes.

| Path | What | Read by |
|------|------|---------|
| `AGENTS.md` | full rules between Nightshade's markers | Codex and other project agents |
| `.github/copilot-instructions.md` | the same managed block with skill links relative to this file | GitHub Copilot |
| `.agents/nightshade/RULES.md` | standalone rules | agents and people |
| `.claude/rules/nightshade.md` | rules with skill links relative to Claude's rules directory | Claude Code |
| `.cursor/rules/nightshade.mdc` | `RULES.md` as an always-on rule | Cursor |
| `.agents/skills/nightshade/` | the `nightshade` Agent Skill: token catalog, palette, components, recipes, token checker | Codex, Cursor, GitHub Copilot, and other Agent Skills tools |
| `.claude/skills/nightshade` | a relative link to the skill, or a refreshed copy where symlinks are unavailable | Claude Code |
| `CLAUDE.md` | `@AGENTS.md`, created only when missing | Claude Code, which doesn't read `AGENTS.md` on its own |
| `GEMINI.md` | imports `AGENTS.md`, reusing an existing import | Gemini CLI |

Commit these files. Agents that read the repository without installing anything (cloud agents, fresh clones) then see the same rules as everyone else.

The install step is skipped in CI, for global installs, and when `NIGHTSHADE_METHODOLOGY_SKIP=1` is set. If your package manager skips install scripts, run `npx nightshade-methodology sync` after installing or upgrading.

Nightshade works on its own or alongside Flexent. Keep local conventions outside the
`<!-- nightshade-methodology:begin -->` and `<!-- nightshade-methodology:end -->` markers.
Updates replace that section in place, including the legacy `[Nightshade] Follow …` line from older installs.
Project text, Flexent's block and other skills retain their owners.

## Commands

```sh
npx nightshade-methodology sync [root]     # install or refresh the rules and skill
npx nightshade-methodology check [root]    # exit 1 if they are missing or stale (for CI)
npx nightshade-methodology tokens [dir…]   # report CSS that breaks the variable grammar, in every directory given
```

`tokens` reads `.css`, `.scss` and the `<style>` blocks of `.vue` files. It checks variable names and fallbacks, selected legacy tokens, units, border arithmetic and `@layer` in Vue styles. It also flags `light-dark()` based on the property name. The checker cannot determine a variable's purpose from its name alone. It doesn't flag ramp steps: single-tone components may read them, and whether a component is multi-tone is a judgment call.

## Other tools

| Tool | Rules | Skill |
|------|-------|-------|
| **Claude Code** (as a plugin) | — | `/plugin marketplace add NightshadeUI/nightshade`, then `/plugin install nightshade@nightshade` |
| **Cursor** (as a plugin) | the plugin adds `rules/nightshade.mdc` as an always-on rule | Customize → Plugins → From GitHub Repository → `NightshadeUI/nightshade` |
| **Claude.ai, Claude Desktop** | paste `.agents/nightshade/RULES.md` into the project instructions | zip `skills/nightshade` and upload it under Settings → Capabilities → Skills |

A plugin installs the skill for one person. The npm package is what makes the rules part of the project.

## Guidelines

- [The model](./skills/nightshade/references/model.md): the seed, the principles, the tiers and cascade layers.
- [Tokens](./skills/nightshade/references/tokens.md): every scale, context and role, with defaults.
- [Palette](./skills/nightshade/references/palette.md): the spec, the generator, adding and tuning tones.
- [Components](./skills/nightshade/references/components.md): the variable grammar, a component template, the prop grammar, app-wide defaults.
- [Control compositions](./skills/nightshade/references/compositions.md) show a labeled preference, a message composer and a period selector.
- [App stylesheets](./skills/nightshade/references/recipes/app-stylesheet.md) show a minimal CSS entry and a shared stylesheet workspace.
- [Growing your own](./skills/nightshade/references/recipes/growing.md): from a palette spec to your own published system.

## How it's built

- **Rules** ([`AGENTS.md`](./AGENTS.md)) load on every turn, so they stay short: only the non-negotiables.
- **The skill** ([`skills/nightshade`](./skills/nightshade/SKILL.md)) follows the open [Agent Skills](https://agentskills.io) format. Agents read only its name and description until a task needs it.
