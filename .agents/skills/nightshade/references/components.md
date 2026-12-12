# Components

Use local CSS variables to express how a control draws its current tone, size and state.

## The variable grammar

Declare each local variable on the component's root class and read it without a fallback.

| Kind | Named after | Holds | Examples |
|------|-------------|-------|----------|
| Color | a role | a color | `--Btn-fill`, `--Chip-text`, `--Toggle-border`, `--Btn-shadow`, `--InputBase-outline` |
| Value | a CSS property | a full value | `--Btn-background`, `--Btn-box-shadow`, `--Bubble-filter` |
| Size | a metric | a length | `--Btn-size`, `--Btn-padding`, `--Toggle-border-size`, `--Chip-radius` |

- Name a full value after the property it feeds. A drop shadow on `filter` uses `--Bubble-filter`. A glyph shadow
  uses `--Checkbox-mark-text-shadow`.
- Remove a shadow with `--Btn-box-shadow: none` or a `transparent` shadow color.

- Put the part before the role or property, as in `--Slider-track-background`, `--Toggle-knob-background` and
  `--Slider-tooltip-text`.
- Omit `-color` and `-surface` suffixes. Use `--Btn-text` and `--Bubble-background`.
- Use `--<Component>-<part>-transparency` for the percentage of background showing through a part.

Use the shadow color in the full value to keep its geometry in one place.

```css
--Btn-shadow: var(--tone-shadow);
--Btn-box-shadow: 0 1px 1px var(--Btn-shadow), 0 1px 5px var(--shadow-medium);
```

## Writing a component

Group scoped styles by base rules, states, then visual variants. The library build
places them in the system's [cascade layer](model.md#cascade-layers).

<!-- #region control-example -->

```vue
<template>
    <button
        class="Tag"
        :class="[
            tone && `tone-${tone}`,
            size && `input-size-${size}`,
            {
                'Tag-round': round,
                'Tag-outline': outline,
                'Tag-flat': flat,
                'Tag-disabled': disabled,
            },
        ]"
        :disabled="disabled">
        <span class="Label">
            {{ label }}
        </span>
    </button>
</template>

<script>
export default {

    props: {
        label: { type: String },
        tone: { type: String },
        size: { type: String },
        round: Boolean,
        outline: Boolean,
        flat: Boolean,
        disabled: Boolean,
    },

};
</script>

<style scoped>
.Tag {
    --Tag-size: var(--input-major-height);
    --Tag-padding: var(--input-major-padding);
    --Tag-font-size: var(--input-font-size);

    --Tag-background: var(--tone-tint);
    --Tag-text: var(--tone-tint-text);
    --Tag-border-size: 0px;
    --Tag-border: transparent;
    --Tag-outline: transparent;
    --Tag-radius: var(--radius-m);
    --Tag-shadow: var(--shadow-light);
    --Tag-box-shadow: 0 1px 1px var(--Tag-shadow);

    box-sizing: border-box;
    height: var(--Tag-size);
    padding: 0 var(--Tag-padding);
    border: var(--Tag-border-size) solid var(--Tag-border);
    border-radius: var(--Tag-radius);
    outline: var(--input-outline-size) solid var(--Tag-outline);
    background: var(--Tag-background);
    box-shadow: var(--Tag-box-shadow);
    color: var(--Tag-text);
    font-size: var(--Tag-font-size);
}

/* States */

.Tag:not(:disabled):focus-visible {
    --Tag-outline: var(--tone-focus-outline);
    --Tag-border: var(--tone-focus-border);
}

.Tag-disabled {
    opacity: var(--input-disabled-opacity);
    filter: var(--input-disabled-filter);
}

/* Looks */

.Tag-round {
    --Tag-radius: calc(.5 * var(--Tag-size));
}

.Tag-outline {
    --Tag-border-size: var(--input-border-size);
    --Tag-border: var(--tone-border);
}

.Tag-flat {
    --Tag-box-shadow: none;
}
</style>
```

- Use the major height and padding for a single-line control. Use minor metrics for knobs and companions.
- Inherit the grid line height for single-line controls. Give wrapping text its own leading with `.prose` or
  `--line-height-prose`. Set a round control's radius to half its height.
- Keep border width stable when selection changes so neighboring controls stay in place.

- Use the shared disabled opacity and filter.
- Apply `--input-hover-overlay` to filled controls and `--input-hover-filter` to wells.
- Draw focus using the tone's focus roles. A text-field wrapper uses `:focus-within` to reflect focus on its input.

<!-- #endregion control-example -->

## Naming classes

- The root and sub-elements are PascalCase and short: `Tag`, `Label`, `Icon`, `Track`, `Knob`. Sub-elements aren't
  prefixed (`Label`, not `Tag-Label`).
- Modifier and state classes are the component plus a camelCased name: `Tag-flat`, `Tag-forceFocus`,
  `Slider-fill-track`.

## The prop grammar

Controls share one set of props. A new control takes the ones that make sense for it, with the same names and meanings:

| Prop | Effect |
|------|--------|
| `tone` | the tone; inherits context unless an app default supplies it |
| `size` | `xs` `s` `m` `l` `xl`; inherits context unless an app default supplies it |
| `flat` | no gradient, no raised shadow |
| `outline` | a border in `--tone-border`. A look, not selected |
| `ghost` | transparent surface and text in `--tone-text`. An outlined ghost button also uses this color for its border |
| `round` | radius of half the control's height |
| `translucent` | blends with the background (`--translucency-*`) and blurs it |
| `disabled` | dimmed, ignores input |
| `forceHover`, `forceFocus`, `forceActive` | show a state without the pointer, for docs and tests |

`v-model` controls emit `update:modelValue`. Content slots are `before`, default and `after`.

## Using the standard components

- Import the controls you use from `@nightshadeui/components`. Each brings its CSS in the `nightshade-components` layer.
- Use `standardComponents` to register the full set by name. Glyphs and the `vTooltip` directive have separate exports.

| Role | Components |
|------|------------|
| Actions and input | `Btn`, `RouterBtn`, `Checkbox`, `Toggle`, `Slider`, `InputBase`, `InputText`, `InputTextarea`, `InputSelect` |
| Layout and labels | `Badge`, `Chip`, `FieldLabel`, `Hint`, `HGroup`, `VGroup`, `InputGroup`, `Filler`, `ToolPanel`, `Tab`, `TabCap` |
| Overlays and menus | `Bubble`, `ContextPopup`, `Tooltip`, `ContextMenu`, `BaseMenu`, `ModalOverlay` |

```ts
import '@nightshadeui/stylesheets';
import { Btn, Toggle } from '@nightshadeui/components';

app.component('Btn', Btn);
app.component('Toggle', Toggle);
```

```ts
import { standardComponents } from '@nightshadeui/components';

for (const [name, component] of Object.entries(standardComponents)) {
    app.component(name, component);
}
```

- Install `vue-router` in apps that use `RouterBtn`.
- Use `Badge` for counts, statuses and units. It renders a `div` at the minor height of its size context.
  In a button’s `after` slot, use `<Badge tagName="span" :label="count" round />`.
- Use `<Hint text="No messages yet." />` for quiet descriptions and empty notices. The default slot accepts inline
  markup, such as a link. Both forms use the subtle text role and prose line height.
- Give overlays a teleport target with `id="overlays"`.
- Initialize component variables from roles on the root class. These locals are implementation details.

Wrap the control and its text together for a clickable label. Field labels default to uppercase in
`--text-subtle`. Customize `.FieldLabel` in the app’s stylesheet
to change the typography here and on inputs with `labelStyle="text"`.

```vue
<HGroup tagName="label">
    <Toggle v-model="digest" />
    <FieldLabel>Weekly digest</FieldLabel>
</HGroup>
```

A base button uses the same fill as `--surface-base`. Give a standalone action on that surface an outline, such as
`<Btn label="Upload photo" outline />`. On a shaded sidebar, a filled base button can mark the current folder.
Use `ghost` for toolbar actions that should show the panel through them.

`Btn` and `RouterBtn` accept `tint` to use `--tone-tint` and `--tone-tint-text`. Combine it with `flat`
to remove the shadows. When `ghost` is also set, the button uses its ghost colors.

## App-wide defaults

Standard controls that use Nightshade defaults resolve a prop in this order:
explicit value, `$nightshade.defaults`, component default. Provide shared defaults once.

```ts
import { reactive } from 'vue';

app.provide('$nightshade', reactive({
    defaults: {
        flat: true,
        round: true,
    },
}));
```

- Explicit props win: `<Btn :round="false">` stays square.
- A bound `undefined` (`:tone="item.tone"`) counts as unset, so the defaults still apply.
- A subtree can provide its own `$nightshade` to override the defaults below it.
- Prefer a context class (`.tone-*`, `.input-size-*`) for a region, and defaults for the whole app.

## Another component library

- Map canvas roles at `:root`.
- Map tone and size variables on the control or on each relevant context.
- A mapping to `var(--tone-fill)` at `:root` inherits the root's resolved fill inside nested tones.
