<!-- flexent-methodology:begin -->
## Flexent methodology

- Build full-stack applications as npm workspace monorepos. Include only the parts the application uses.
- Compose application services through mesh-ioc in the executable’s `App.ts`. A library can use a mesh for its own collaborators and accept shared services from the consuming application.
- Follow project-specific rules first. Within their scope, directory and package microconventions take precedence over general rules.
- Keep project-specific extensions alongside Flexent. Apply the same ownership, layering and naming rules to new package roles.

## Workspaces

- Declare workspace globs at the private root. Keep a single root lockfile. Give each package a scoped npm name and explicit exports.
- Start with `packages/util`, `packages/cli`, `packages/server`, `packages/frontend` and `packages/proto` as needed.
- Use `@flexent/stack-cli` for Commander entry points, `@flexent/stack-backend` for services and `@flexent/stack-frontend` for Vue apps.
- A single frontend or protocol package may live at `frontend/` or `proto/`. Give each workspace exactly one location.
- Group multiple services under `backend/api`, `backend/background` and, for shared implementation, `backend/shared`.
- Group multiple frontends under `frontend/<app>`. Put shared client code in `frontend/shared` and shared CSS in `frontend/stylesheets`.
- Keep distinct contracts in packages such as `packages/api-proto`. Name specialized packages for their responsibility.
- Dependencies point from apps to framework, domain and utility packages. Keep domain models independent of transport, persistence and UI.
- Follow the [package scripts](../.agents/skills/flexent/references/scripts.md) and [util package conventions](../.agents/skills/flexent/references/util.md).

## Modules and names

- Use `src/main/` for compiled package sources and `src/test/` for their tests. Vue apps use `src/App.ts` and the frontend layout.
- Every `index.ts` is a sorted barrel of re-exports. Put definitions, imports, registration and side effects in their own modules.
- Import siblings directly. Name each class module after its one class in PascalCase.
- Put internal steps in private methods, including steps independent of `this`. Put operations on an entity or format with its owner.
- Put top-level functions in the util package. In a specialized package use a subject-named module under `src/main/helpers/` only when no class owns the operation. Vue apps use `src/helpers/` for this exception.
- Name actions with a verb and object, such as `listOrders` or `setTitle`. Use nouns for getters and predicates such as `isReady` for booleans.
- Ban dangling prepositions (`pathFor`, `idsOf`) and sentence-fragment APIs (`withTitle('Hello')`). Use `getFilePath`, `listIds` and `setTitle('Hello')`.
- Use `remove` for collection membership and `delete` for destroying an entity. Preserve established wire names.

## Objects and contracts

- Put persistent state in fields, per-call choices in arguments and collaborators in injected services. Give each fact one owner.
- A class owns state, collaborators or a lifecycle. Reserve static methods for the named constructors `create` and `decode`.
- Register services with argument-free constructors. Inject with `@dep()` in Node or `dependency(this, Key)` in Vite. Read configuration through an injected dependency.
- Use aliases for two keys that resolve to one instance. Connect an owned instance with constructor inputs. Create a child mesh for shared per-request, connection or session state. Follow the [IoC examples](../.agents/skills/flexent/references/ioc.md).
- Treat files, network input, storage and clipboard data as `unknown`. Decode once at the boundary. Define defaults in the schema or form. Check mutable conditions at the time of the operation.
- Write explicit fields on named interfaces. Use string literal unions or enums for fixed string choices and simple interface extension for specialization.
- Keep `Pick`, `Omit`, `Parameters`, `ReturnType`, mapped types, conditional types, intersections and unions of different value shapes out of application code. Keep type manipulation inside specialized libraries that implement generic APIs.
- Preserve optional fields end to end. Declare absent fields with `?`. Use `T | null` or `T | undefined` when a value can be absent, including a union of string literals.
- Use `catch (error: any)` or `catch {}`. Log an operation-specific message with `{ error }`. Branch on `error?.name`, `error?.code` or `error?.status` only when recovery differs.

## Package microconventions

- A [protocol package](../.agents/skills/flexent/references/protocol.md) contains only schema pairs, domain pairs, `protocol.ts` and a barrel. Write method and event envelopes inline.
- An [error package](../.agents/skills/flexent/references/errors.md) contains one named error subclass per file and a sorted barrel.
- Apply the [backend skill](../.agents/skills/flexent-backend/SKILL.md) when changing server code. Register every domain implementation in the HTTP request or WebSocket connection scope.
- Apply the [frontend skill](../.agents/skills/flexent-frontend/SKILL.md) when changing Vue code. Keep managers app-scoped and controllers per instance. Use plain JavaScript Options API components.

## Change checks

- Split long methods at a step with a distinct job. Split long classes, files and components at a responsibility boundary. Wrap lines at 120 columns.
- Simplify compound checks. Remove guards already guaranteed by the decoder or caller contract. Extract at the fourth similar call site when callers change together.
- Write multi-property object literals over several lines. Follow the [code and lint conventions](../.agents/skills/flexent/references/style.md).
- Test public behavior. Run `tsc -b`, lint and the tests of each touched package. Fix drift within scope or record it in `TODO.md`.
- Commit only when asked. Use Conventional Commits (`type: short summary`).
<!-- flexent-methodology:end -->

<!-- nightshade-methodology:begin -->
# Nightshade methodology

- Apply these design-system conventions alongside the project's own rules and any framework methodology it uses.
  Follow the project's design system when it defines a more specific convention.
- An app grown directly from the seed owns its palette, styles and components.
- Apps using a shared system import its public API. Keep product-specific changes in the app and propose reusable
  additions to the shared package.

## Tokens and context

- Trace a component value back to its source. Settings can use scale steps, and tone roles can use canvas roles.

```text
--color-primary-500 → --tone-500 → --tone-fill → --Btn-fill
--input-size-s-major-height → --input-major-height → --Btn-size
```

- Set scales, settings and canvas roles at `:root` in the system's layer.
- Pair surfaces with their matching borders, such as `--surface-deep` and `--border-deep`. Use `--tone-fill` for a
  solid control.
- Shadow roles supply a color. The component supplies offsets, blur and spread.
- Set subtree context with `.tone-<name>` and `.input-size-<xs|s|m|l|xl>`. The root defaults to `base` and `m`.
- Declare tone role overrides on each affected context so they resolve against its ramp.
- Use an existing role when it names the intended use. A multi-tone control can also read a context step such as
  `--tone-200`. A single-tone component may read its named ramp directly.
- Keep `light-dark()` in the palette and roles. Give roles at least two words and omit type suffixes.
- A new tone role must have meaning across tones. A new canvas role must have meaning across levels.

## Palette

- Commit the spec and generated `palette.css` together. Import the CSS alongside `@nightshadeui/stylesheets`.
- Prototypes can import the starter at `@nightshadeui/stylesheets/palette.css`.
- Include `base` and `primary` in a custom ramp list. To add a tone, add a ramp and regenerate its class.
- Check foregrounds against their backgrounds in both schemes.

```bash
npx nightshade palette -f palette.json -o src/styles/palette.css
```

## Size and type

- Use `--sp*` for spacing and `--font-size-*` for pixel-based type steps. Reserve `em` and `rem` for letter spacing.
- Size single-line controls as border boxes using `--input-major-height`. Use the minor height for companions.
- Take padding and gap directly from the size context. Set a round control's radius to half its height.
- Inherit the body line height (default `--sp2`) for single-line controls and labels on the spacing grid.
- Give text that can wrap an appropriate line height. For paragraphs, descriptions, messages and empty notices,
  apply `.prose` or set `line-height: var(--line-height-prose)` on the text or its prose container.
- Reserve `h1`–`h6` for the hierarchy of documents and prose. Give application titles and panel headers their own
  component, role class or utility, such as `SectionTitle.vue`. Define their typography in the app’s design system.
- Give prose headings and `pre` their own size and unitless line height. Scope inline code sizing to prose.

## Components

- Arrange standard controls in an `HGroup` for a row or a `VGroup` for a column. Choose the `gap` for the
  grouping, such as `gap="2"` between stacked fields or `gap="0-5"` between a field and its hint.
- When using the standard Vue components, use `Hint` for de-emphasized descriptions and empty notices.
  Supply plain text through `text`, or use the default slot for inline markup such as links.
- Label a toggle or checkbox by wrapping the control and a `FieldLabel` in `HGroup tagName="label"`.
  The native label makes its text clickable. Style `.FieldLabel` in the app layer to customize both these labels
  and the text-style labels on inputs.

- Initialize `--<Component>-*` variables on the root class and read them without per-use fallbacks. They are
  implementation details.
- Name a color after its role, a full value after its CSS property, and a length after its metric. Put a part before
  its role or property, as in `--Slider-track-background`. Omit `-color` and `-surface` suffixes.

```css
.Btn {
    --Btn-size: var(--input-major-height);
    --Btn-shadow: var(--tone-shadow);
    --Btn-box-shadow: 0 1px 2px var(--Btn-shadow);
}
```

- Use PascalCase for root and part classes (`Btn`, `Label`). Prefix modifiers and states with the component name
  (`Btn-flat`, `Toggle-forceFocus`).
- Adopt the shared props that apply to the control: `tone`, `size`, `flat`, `outline`, `ghost`, `round`,
  `translucent`, `disabled` and `force*`.
- Explicit props override `$nightshade.defaults`. Omit unset tone and size classes so controls inherit the region's
  context.
- Emit `update:modelValue` for v-model. Keep the content slots `before`, default and `after`.
- Use the shared disabled settings. For hover, use the overlay on fills and the filter on wells.
- Draw focus using the tone's focus roles with `:focus-visible`, or `:focus-within` on a field wrapper.
- Base buttons fill with `--tone-0`, which matches `--surface-base`. On that surface, use `outline` for a visible
  edge. On a shaded panel, the base fill can stand on its own. Use `ghost` for an action that blends into its panel.
- Use `tint` on a button for chip colors. For partial selection, pair it with `aria-pressed="mixed"`.
- In an outlined button group, give every option `outline`, omit `ghost` throughout and show selection with `tone`.
  Each option then draws its border from its own `--tone-border`. In a borderless toolbar, inactive actions can use `ghost`.

## Cascade layers

- Declare the order before CSS imports and first in the app's HTML head. Use the same order in both places.

```css
@layer nightshade, nightshade-docs, nightshade-components, acme;
```

- List wrapped libraries between `nightshade-components` and the system's layer (`acme` above).
- For VitePress, use `cssLayerOrder()` from `nightshade/vite`.
- Place `cssLayer()` before `vue()` to layer library components. Keep layer declarations in the build and CSS entry.
- An app can leave its component CSS unlayered. Put resets that supply defaults before the components they target.

## Checks and references

- After editing CSS, run `npx nightshade-methodology tokens <dir>…` on the affected directories.
- Use the `nightshade` skill for the [control compositions](../.agents/skills/nightshade/references/compositions.md) and
  the [app stylesheet recipe](../.agents/skills/nightshade/references/recipes/app-stylesheet.md).
<!-- nightshade-methodology:end -->
