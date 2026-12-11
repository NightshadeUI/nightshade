# Components

Use local CSS variables to express how a control draws its current tone, size and state.

## The variable grammar

Declare each local variable on the component's root class and read it without a fallback.

| Kind | Named after | Holds | Examples |
|------|-------------|-------|----------|
| Color | a role | a color | `--Btn-fill`, `--Chip-text`, `--Toggle-border`, `--Btn-shadow`, `--InputBase-outline` |
| Value | a CSS property | a full value | `--Btn-background`, `--Btn-box-shadow`, `--Bubble-filter` |
| Size | a metric | a length | `--Btn-size`, `--Btn-padding`, `--Toggle-border-size`, `--Chip-radius` |

The property is the one the value feeds: a shadow drawn with `filter: drop-shadow()` is `--Bubble-filter`, a glyph's `text-shadow` is `--Checkbox-mark-text-shadow`. A color variable always holds a color: to drop a shadow, set its geometry (`--Btn-box-shadow: none`) or the color to `transparent`, never the color to `none`.

Parts go between the component and the name: `--Slider-track-background`, `--Toggle-knob-background`, `--Slider-tooltip-text`. No `-color` suffix (`--Btn-text`, not `--Btn-text-color`) and no `-surface` suffix (`--Bubble-background`). A knob that fades a part over what's behind it is `--<Component>-<part>-transparency`, a percentage.

Color knobs feed value knobs, which keeps geometry in one place:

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

Use the major height and padding for a single-line control, and the minor height
for a knob or a companion such as a checkbox. Leave line height inherited.
A round control uses half its height as its radius. Keep border width stable
when selection changes so neighboring controls stay in place.

Use the shared disabled opacity and filter. Hover uses `--input-hover-overlay`
on filled controls and `--input-hover-filter` on wells. Draw focus with the
tone's focus roles. A text-field wrapper uses `:focus-within` to reflect focus
on the input inside it.

<!-- #endregion control-example -->

## Naming classes

- The root and sub-elements are PascalCase and short: `Tag`, `Label`, `Icon`, `Track`, `Knob`. Sub-elements aren't prefixed (`Label`, not `Tag-Label`).
- Modifier and state classes are the component plus a camelCased name: `Tag-flat`, `Tag-forceFocus`, `Slider-fill-track`.

## The prop grammar

Controls share one set of props. A new control takes the ones that make sense for it, with the same names and meanings:

| Prop | Effect |
|------|--------|
| `tone` | the tone; inherits context unless an app default supplies it |
| `size` | `xs` `s` `m` `l` `xl`; inherits context unless an app default supplies it |
| `flat` | no gradient, no raised shadow |
| `outline` | a border in `--tone-border`. A look, not selected |
| `ghost` | no surface; text in `--tone-text`. Unchosen stays ghost; chosen drops it |
| `round` | radius of half the control's height |
| `translucent` | blends with the background (`--translucency-*`) and blurs it |
| `disabled` | dimmed, ignores input |
| `forceHover`, `forceFocus`, `forceActive` | show a state without the pointer, for docs and tests |

`v-model` controls emit `update:modelValue`. Content slots are `before`, default and `after`.

## Using the standard components

`@nightshadeui/components` is an opt-in set of Vue controls on this grammar: `Btn`, `RouterBtn`, `Chip`, `InputText`, `InputTextarea`, `InputSelect`, `InputGroup`, `Toggle`, `Checkbox`, `Slider`, `HGroup`, `VGroup`, `Filler`, `ToolPanel`, `Tab`, `Bubble`, `ContextPopup`, `Tooltip` (with the `v-tooltip` directive), `ContextMenu`, `BaseMenu`, `ModalOverlay`.

Import the ones you use. Each brings its own CSS (in the `nightshade-components` layer), so an app that uses `Btn` and `Toggle` ships only their styles:

```ts
import '@nightshadeui/stylesheets';
import { Btn, Toggle } from '@nightshadeui/components';

app.component('Btn', Btn);
app.component('Toggle', Toggle);
```

Or register all of them: `standardComponents` maps every name to its component.

`RouterBtn` needs `vue-router` in the app. Overlays teleport into an element with `id="overlays"`. Each control's `--<Component>-*` locals are defaulted on its root class from roles; they are how the control is written, not a restyle API.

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

Map the library's variables where their inputs are in scope. A canvas role can
be mapped at `:root`. For a variable that should follow nested tone or size
classes, declare the mapping on the control itself or on each relevant context.
A variable defined as `var(--tone-fill)` at `:root` inherits the root's
resolved fill even inside a different tone.
