# Components

## Local variables

- The component's root class initializes its private CSS variables. Each read uses the local without a fallback.
- Colors take role names such as `--Btn-fill`, `--Chip-text` and `--Toggle-border`.
- Full values take property names such as `--Btn-background`, `--Btn-box-shadow` and `--Bubble-filter`.
- Lengths take metric names such as `--Btn-size`, `--Toggle-border-size` and `--Chip-radius`.
- A part precedes its role or property, as in `--Slider-track-background` or `--Checkbox-mark-text-shadow`.
- Names omit `-color` and `-surface` suffixes. `--Toggle-knob-transparency` measures the background showing through.
- Shadow roles supply a color. The control owns offsets, blur and spread. A flat variant can set the shadow to `none`.

```css
.Btn {
    --Btn-shadow: var(--tone-shadow);
    --Btn-box-shadow: 0 1px 1px var(--Btn-shadow), 0 1px 5px var(--shadow-medium);
}
```

## Classes and props

- Root and part classes use PascalCase, such as `Tag`, `Label` and `Knob`.
- Modifier and state classes include the component name, as in `Tag-flat` and `Tag-forceFocus`.
- Scoped styles group base rules, states and variants in that order. The library build supplies the
  [cascade layer](model.md#cascade-layers).
- Each control supports the props that apply to it. `v-model` binds `modelValue` and listens for `update:modelValue`.
- The content slots are `before`, default and `after`.

### Appearance

- `tone` and `size` select context classes. Sizes range from `xs` through `s`, `m` and `l` to `xl`.
- `flat` removes the gradient and raised shadow. `round` sets the radius to half the height.
- `outline` adds a visible edge. Selection is a separate state.
- `ghost` shows the surface behind the control and uses `--tone-text` for the text and optional button border.
- `tint` pairs `--tone-tint` with `--tone-tint-text` on `Btn`, `RouterBtn` and `Badge`. `ghost` takes precedence.
- `translucent` blends and blurs the background using `--translucency-*`.

### Interaction

- `disabled` dims the control and blocks input.
- `forceHover`, `forceFocus` and `forceActive` display states in demos and tests.
- `hoverOverrides`, `focusOverrides` and `activeOverrides` change style props while the corresponding state applies.

## Example control

<!-- #region control-example -->

```vue
<template>
    <button
        type="button"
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

- Major height and padding size single-line controls. Knobs and companions use minor metrics.
- Single-line text inherits the grid line height. Wrapping text uses `.prose` or `--line-height-prose`.
- A stable border width keeps adjacent controls in place when selection changes.
- Disabled controls share opacity and filter settings.
- Fills use `--input-hover-overlay` on hover. Wells use `--input-hover-filter`.
- Focus uses the tone's focus roles. A text-field wrapper reflects focus on its input with `:focus-within`.

<!-- #endregion control-example -->

## Standard Vue components

- Named imports from `@nightshadeui/components` include styles in the `nightshade-components` layer.
- `standardComponents` exposes the full set for global registration. Glyphs and `vTooltip` have separate exports.
- `RouterBtn` depends on `vue-router`. Overlays teleport to `#overlays` in the app shell.

```ts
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

### Control families

- Actions include `Btn` and `RouterBtn`. `Toggle`, `Checkbox` and `Slider` edit individual values.
- `InputText`, `InputTextarea` and `InputSelect` share the `InputBase` frame.
- `FieldLabel` and `Hint` accompany fields. `Badge` and `Chip` display short values.
- `HGroup`, `VGroup`, `InputGroup`, `Filler`, `ToolPanel`, `Tab` and `TabCap` arrange controls.
- Overlays and menus include `Bubble`, `ContextPopup`, `Tooltip`, `ModalOverlay`, `BaseMenu` and `ContextMenu`.

### Buttons and badges

- A base button fills with `--tone-0`, the same color as `--surface-base`. An outline distinguishes it on that surface.
- A shaded panel can supply enough contrast for a base button on its own. Ghost actions blend into a toolbar.
- [Selectable button groups](selectable-button-groups.md) express selection through tone and `aria-pressed`.
  A partially selected toggle button pairs `tint` with `aria-pressed="mixed"`.
- `Badge` displays a count, status or unit at the minor height. A badge inside a button renders as a `span`.

```vue
<Btn type="button" label="Inbox" outline>
    <template #after>
        <Badge tagName="span" :label="count" round />
    </template>
</Btn>
```

## App-wide defaults

- Explicit props take precedence over `$nightshade.defaults`, followed by the component's own defaults.
- `:round="false"` overrides a shared `round: true`. A bound `undefined` counts as unset.
- A subtree can provide its own `$nightshade`. If tone or size remains unset, the control inherits the CSS context.

```ts
import { reactive } from 'vue';

app.provide('$nightshade', reactive({
    defaults: {
        flat: true,
        round: true,
    },
}));
```

## Other component libraries

- Canvas variables can map to roles at `:root`.
- Tone and size mappings belong on the control or each relevant context.
- A variable assigned `var(--tone-fill)` at `:root` keeps the root's resolved fill inside nested tones.
