## Flexent directory migration

- Use the Flexent release whose structure check and `flexent/source-layout` rule accept `src/bin/` alongside `src/main/` and `src/test/`. Update Flexent methodology and both ESLint packages together.
- Move production code and styles to `src/main/`. Keep tests and fixtures in `src/test/`.
- Preserve public package names and export keys, including `./src`, `./src/dom`, `./css`, `./vite` and stylesheet subpaths. Change their targets inside the packages.

### Libraries and tools

```text
packages/canvas/src/main/CanvasController.ts
packages/canvas/src/test/
packages/components/src/main/components/
packages/docs/src/main/docs-theme.ts
packages/stylesheets/src/main/index.css
packages/cli/src/bin/cli.ts
packages/cli/src/main/App.ts
packages/methodology/src/bin/nightshade-methodology.mjs
packages/website/src/main/controllers/ProfileEditor.ts
```

- Move the flat sources in canvas, components, docs, particle-system, scroller, util and palette-generator. Update Vite library entries, declaration generation, TypeScript includes and test imports.
- Preserve the local `nanoevent` streams in `CanvasEvents` and `ParticleSystemController`. Verify that detaching `ParticleCanvasController` removes its listener group and leaves other controllers subscribed.
- Move the stylesheet tree with its CSS declarations. Update the palette command, module exports and website imports. Preserve cascade order.
- Move the umbrella package and Vite plugin entry files and declarations under their own `src/main/`. Check npm file lists against every exported path.
- Move the CLI entry from `src/cli.ts` to `src/bin/cli.ts`. Import `../main/App.js`, read `../../package.json` and retarget compiled exports to `out/bin/cli.js` and `out/bin/cli.d.ts`.
- Move the npm wrapper to `packages/cli/src/bin/nightshade.mjs`. Import `../../out/bin/cli.js` from it. Update the published bin, file list, palette scripts and lockfile.
- Move the methodology launchers from `cli/` to `src/bin/`. Update bin, build and postinstall commands, imports and package-root resolution. Keep rules and skill assets discoverable.

### Website and instructions

- Move site managers, controllers, views, components and pages under `packages/website/src/main/`. Set VitePress `srcDir` to `src/main/pages`. Update theme imports and preserve public asset URLs.
- Keep `ProfileEditor` on `EditSession` with its existing save and discard behavior. Palette Studio persists each live change. Keep keyed loading in the consuming app.
- Update project-owned paths in `AGENTS.md` and the Nightshade methodology examples, including palette output. Run both methodology installers and verify their blocks coexist.

## Verification

- Run `npx flexent-methodology check`, `npx flexent-methodology structure .` and `npx nightshade-methodology tokens packages`.
- Run `npm run build`, `npm run lint` and `npm test`. Inspect `npm pack --dry-run` for the changed libraries and verify the source, compiled, CSS and CLI entry points.
