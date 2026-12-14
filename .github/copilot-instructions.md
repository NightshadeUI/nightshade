<!-- flexent-methodology:begin -->
## Flexent methodology

These conventions apply to all work in the repository. The task determines which parts of the project are in scope.
Project rules take precedence. Within a package or directory, its local conventions take precedence over general rules.

## Workspaces

- Flexent repositories use npm workspaces. The private root declares each workspace once and owns the single lockfile.
- Each package has a scoped npm name and explicit exports. Each distinct protocol has its own workspace.
- Protocols own contracts exchanged across applications, processes and replicas. Define domain entities
  and create, update and query specs there. Reuse their schemas across transports. Add an `EntityInfo`
  projection only when a list, query or event needs a smaller representation.
- Apps depend on framework, domain and utility packages. Domain models are independent of transport, persistence and UI.
- Each executable composes its services through mesh-ioc in `src/main/App.ts`. A library may own a mesh and receive
  shared services from its consumer.
- Project extensions follow the same ownership, layering and naming conventions.

## Directory structure

The [workspace examples](../.agents/skills/flexent/references/directory-structure.md) illustrate where code belongs.
Libraries live under `packages/`. Multiple services use `backend/<service>/` and multiple Vue apps use
`frontend/<app>/`. The two groups are independent. For example, one server in `packages/server/` can serve
two apps under `frontend/`.

Every workspace has the same source layout. Unused directories are omitted.

```text
<workspace>/
    package.json
    src/
        bin/
        main/
        test/
```

- `src/bin/` contains thin executable launchers. The [package scripts](../.agents/skills/flexent/references/scripts.md)
  describe entry points and compiled output.
- `src/main/` contains implementation, including application bindings and lifecycle methods.
  Directory names in the server and Vue conventions below are relative to `src/main/`.
- `src/test/` contains tests, fixtures and test helpers. Protocol tests live in consuming workspaces.
- [Utility modules](../.agents/skills/flexent/references/util.md) are isomorphic. Commander apps use `@flexent/stack-cli`.

### Server packages

- Services use `@flexent/stack-backend` and follow the [server tree](../.agents/skills/flexent-backend/SKILL.md).
  Only `App.ts` and optional `PeerScope.ts` sit directly in `src/main/`. See the
  [backend testing guide](../.agents/skills/flexent-backend/references/test.md) for per-test setup and database fixtures.
- Peer code lives in `auth/`, `http/`, `ws/` and `domains/`. Only `FooDomainImpl.ts` files belong in `domains/`.
  Each implementation is bound per HTTP request or WebSocket connection.
- Business logic belongs in `services/` or `services/<category>/`, persistence in `storage/` and external clients
  in `remotes/<foo>/`. Keep types private to a third-party client in its `types/` directory.
- Replicated events use [`@flexent/event-dispatcher`](../.agents/skills/flexent-backend/references/events.md).
  The backend registers protocol schemas in its `events/` catalog. An adapter forwards selected events to clients.
- App-scoped clients come from `@flexent/db-mongo`, `@flexent/db-postgres` or `@flexent/db-redis`.
  Application-specific extensions and pools belong in [`src/main/db/`](../.agents/skills/flexent-backend/references/db.md).

### Vue packages

- Vue apps use `@flexent/stack-frontend` and follow the [Vue trees](../.agents/skills/flexent-frontend/SKILL.md).
  Components use plain JavaScript with the Options API.
- App-wide state belongs in `managers/`, per-instance state in `controllers/` and draft sessions in `sessions/`.
- RouterManager targets `components/<route>/FooView.vue`. ViteSSG reserves `pages/` for route pages.
  Both use `components/<route>/partials/` for screen-specific components.
- Shared controls belong in `components/shared/`, layouts in `components/layouts/` and CSS in `stylesheets/`.

## Modules and names

- Every `index.ts` contains only sorted re-exports. Imports, definitions, registration and side effects belong elsewhere.
- Siblings import each other directly. A class module takes the PascalCase name of its one class.
- Internal steps are private methods, even when independent of `this`. Entities and formats own their operations.
- Top-level functions belong in util. A subject-named module in `src/main/helpers/` is a last resort for
  package-specific operations with no class owner.
- Actions use a verb and object, such as `listOrders` or `setTitle`. Getters use nouns and booleans use predicates like
  `isReady`. Avoid dangling prepositions (`pathFor`, `idsOf`) and fragments (`withTitle('Hello')`).
- `remove` ends collection membership and `delete` destroys an entity. Preserve established wire names.

## Objects and contracts

- Each fact has one owner. Fields hold persistent state, arguments express per-call choices and services supply
  collaborators through dependency injection.
- Use [nanoevent](../.agents/skills/flexent/references/conventions.md) for local application events. Pass the owner as the
  subscription group and call `removeAll(this)` on its event sources when the owner stops.
- A class owns state, collaborators or a lifecycle. The only static methods are named constructors `create` and `decode`.
- Registered services have argument-free constructors. Dependencies, including configuration, are injected with
  `@dep()` in Node or `dependency(this, Key)` in Vite.
- [IoC examples](../.agents/skills/flexent/references/ioc.md) cover aliases for one instance under two keys, connected instances
  with constructor inputs and child meshes for shared request, connection or session state.
- Files, network input, storage and clipboard data enter as `unknown`. Decode once at the boundary. Defaults belong
  in the schema or form. Check mutable conditions at the time of the operation.
- Named interfaces declare fields explicitly. Fixed string choices use literal unions or enums.
- `Pick`, `Omit`, `Parameters`, `ReturnType`, mapped types, conditional types, intersections and unions of different
  value shapes are reserved for specialized libraries implementing generic APIs.
- Preserve optionality end to end. Fields that may be absent use `?`. Values that may be absent use `T | null` or
  `T | undefined`, including when `T` is a string literal union.
- Use `catch (error: any)` or `catch {}`. Log an operation-specific message with `{ error }`. Branch on `error?.name`,
  `error?.code` or `error?.status` only when recovery differs.
- A [protocol package](../.agents/skills/flexent/references/protocol.md) contains only schema pairs, domain pairs, `protocol.ts`
  and a barrel. Schemas allow one optional category under `schema/`.
- Declare every field explicitly in each protocol interface and its Airtight schema. Define `Entity` and
  `EntityInfo` independently. Never inherit fields or extract a schema’s property map. Reuse whole schemas
  for nested fields, such as `spec: OrderUpdateSpecSchema.schema`.
- In domains, avoid named `*Request`, `*Response` and `*Event` envelopes. Prefer inline objects such as
  `{ order: Order }` and `Event<{ order: OrderInfo }>`. This lets the protocol add optional fields without
  changing the entity schema or breaking the existing payload shape. In domain interfaces and `DomainDef`,
  put every envelope field on its own line, even a single field. Keep empty envelopes as `{}`.
- Follow the [complete Protocomm CRUD example](../.agents/skills/flexent-backend/references/crud.md). Keep IDs outside `spec`. In updates,
  omitted or `undefined` fields stay unchanged and `null` clears a nullable field.
- An [error package](../.agents/skills/flexent/references/errors.md) has one named error subclass per file and a sorted barrel.

## Change checks

- Split long methods at a distinct step. Split long classes, files and components at a responsibility boundary.
- Simplify compound checks. Remove guards already guaranteed by the decoder or caller contract. Extract at the fourth
  similar call site when callers change together.
- The [code and lint conventions](../.agents/skills/flexent/references/style.md) use a 120-column limit and multiline
  object literals for multiple properties.
- For code changes, test public behavior. Run `tsc -b`, lint and the tests of each touched package.
  Fix drift within scope or record it in `TODO.md`.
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
npx nightshade palette -f src/main/stylesheets/palette.json -o src/main/stylesheets/palette.css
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
