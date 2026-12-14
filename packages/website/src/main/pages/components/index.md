---
title: Control grammar
---

# Control grammar

<p class="Lead">How to write a reusable control: it reads roles and the size context, takes a shared set of props, and defaults its own <code>--&lt;Component&gt;-*</code> on its root class. Do that, and it works in any tone, size and scheme.</p>

The standard components are an opt-in that already follows this. Already have a library? Skip the package and map that library's variables to the same roles and context. The styles don't care who reads them.

## The prop grammar

Every control you write takes the props that make sense for it, with the same names and meanings. For standard controls, an explicit `tone` or `size` wins, followed by app-wide defaults, then the region's context.

<PlaygroundBar active />

<Demo>
    <Btn label="Button" tone="primary" />
    <InputText placeholder="Text field" />
    <Toggle :modelValue="true" tone="primary" />
    <Checkbox :modelValue="true" tone="primary" />
    <Slider :modelValue="40" tone="primary" style="width: 160px" />
</Demo>

The playground bar above sets the same props on every demo of this section. Try it on any page.

| Prop | Type | Effect |
|------|------|--------|
| `tone` | tone name | the [tone](/styles/tones); inherits context unless an app default supplies it |
| `size` | `xs` `s` `m` `l` `xl` | the [input size](/styles/sizing#input-sizes); inherits context unless an app default supplies it |
| `flat` | boolean | no gradient, no raised shadow |
| `outline` | boolean | a border in `--tone-border`. A look, not selected |
| `ghost` | boolean | transparent surface and text in `--tone-text`. An outlined ghost button also uses this color for its border |
| `round` | boolean | radius of half the control's own height |
| `translucent` | boolean | blends with the background and blurs it |
| `disabled` | boolean | dimmed, and ignores input |
| `forceHover`, `forceFocus`, `forceActive` | boolean | show a state without the pointer, for docs and tests |
| `hoverOverrides`, `focusOverrides`, `activeOverrides` | object | style props that apply only in that state |

No prop means something else on another control. `v-model` controls emit `update:modelValue`. Content slots are `before`, default and `after`.

The standard set, as examples:

| Control | Takes |
|---------|-------|
| `Btn`, `RouterBtn` | all of them |
| `Badge` | `tone`, `size`, `flat`, `outline`, `ghost`, `round`, `translucent` |
| `Toggle`, `Slider` | all but `forceActive` and `activeOverrides` |
| `Checkbox` | all but `translucent`, `forceActive` and `activeOverrides` |
| `InputText`, `InputTextarea`, `InputSelect` | all but `translucent`, `forceActive` and `activeOverrides` |
| `Chip` | all but `forceActive` and the state overrides |
| `ToolPanel` | `size`, `flat`, `outline`, `round` |
| `Tab` | `tone`, `size` |

`Badge`, `Btn` and `RouterBtn` also take `tint` for chip colors. `ghost` takes precedence when both are set.

### State overrides

The overrides take the same style props. A ghost button that turns solid primary on hover:

<Demo>
    <Btn label="Hover me" ghost :hoverOverrides="{ ghost: false, tone: 'primary' }" />
</Demo>

```html
<Btn
    label="Hover me"
    ghost
    :hoverOverrides="{ ghost: false, tone: 'primary' }" />
```

## The variable grammar

Default each local on the component's root class, from roles and the size context, and read it with no fallback.

| Kind | Named after | Holds | Examples |
|------|-------------|-------|----------|
| Color | a role | a color | `--Btn-fill`, `--Chip-text`, `--Toggle-border`, `--Btn-shadow` |
| Value | a CSS property | a full value | `--Btn-background`, `--Btn-box-shadow` |
| Size | a metric | a length | `--Btn-size`, `--Btn-padding`, `--Slider-knob-size`, `--Toggle-border-size` |

Parts go in between: `--Slider-track-background`, `--Toggle-knob-transparency`. No `-color` and no `-surface` suffixes.

Color knobs feed value knobs, so geometry lives in one place:

```css
--Btn-shadow: var(--tone-shadow);
--Btn-box-shadow: 0 1px 1px var(--Btn-shadow), 0 1px 5px var(--shadow-medium);
```

These locals are the control's own. They are not tokens, and they are not a restyle API for someone else's class.

## Writing a control

<!-- @include: ../../../../../methodology/skills/nightshade/references/components.md#control-example -->

Root and parts are PascalCase and short (`Tag`, `Label`). Modifiers are the component plus camelCase (`Tag-flat`, `Tag-forceFocus`).

## Context, not configuration

With no tone or size supplied by props or app defaults, a control inherits both from its surroundings. One class changes a whole group:

```html
<div class="tone-danger input-size-s">
    <InputText label="Name" />
    <Btn label="Remove" />
</div>
```

## App-wide defaults

Every prop resolves in three steps: the prop you pass, then `$nightshade.defaults`, then the component's own default. Provide the defaults once, and every control that doesn't set a prop takes them:

```ts
import { reactive } from 'vue';

app.provide('$nightshade', reactive({
    defaults: {
        round: true,
        flat: true,
    },
}));
```

That's what the Flat, Round, Outline and Translucent switches do, in the home page hero and in the playground bar: they set the defaults for this whole site. Because the defaults object is reactive, the site re-renders in place.

- **Explicit props win.** `<Btn :round="false">` stays square. A bound `undefined` (`:tone="item.tone"`) isn't explicit: the defaults still apply.
- **Defaults cascade like context.** A component that provides its own `$nightshade` overrides them for its subtree.
- **Prefer a context class for a region,** and defaults for the whole app.

## Combinations

Try a complete [profile form, chat, confirmation popup, inbox and data cards](/components/examples) on the Examples page.

Controls are built to sit together: one height per size, one grid, one set of switches. Flip the playground bar above and watch them change in step, in both schemes.

<Demo dual column :initial="{ name: 'Ada', comment: '', notify: true, plan: 'team', seats: 12 }" v-slot="{ state }">
    <HGroup align="end">
        <InputText v-model="state.name" label="Your name" labelStyle="text" class="flex-1" />
        <Btn label="Save" tone="primary" />
    </HGroup>
    <InputTextarea v-model="state.comment" label="Comment" labelStyle="tab" tone="secondary" placeholder="Say something nice" />
    <HGroup justify="space-between" wrap>
        <InputGroup role="group" aria-label="Plan">
            <Btn
                v-for="plan in ['solo', 'team', 'org']"
                :key="plan"
                :label="plan"
                tint
                :tone="state.plan === plan ? 'primary' : 'base'"
                :aria-pressed="state.plan === plan"
                @click="state.plan = plan" />
        </InputGroup>
        <HGroup tagName="label">
            <Toggle v-model="state.notify" tone="primary" />
            <FieldLabel>Notify me</FieldLabel>
        </HGroup>
    </HGroup>
    <ToolPanel>
        <Badge :label="`${state.seats} seats`" tone="secondary" tint />
        <Slider v-model="state.seats" :min="1" :max="50" size="s" tone="secondary" class="flex-1" />
        <Btn icon="fas fa-check" size="s" tone="success" square />
    </ToolPanel>
</Demo>

## The standard components

An opt-in Vue set on this grammar. Import the ones you use. Each brings its own CSS, in the `nightshade-components` layer:

```bash
npm i @nightshadeui/stylesheets @nightshadeui/components
```

```ts
import '@nightshadeui/stylesheets';
import { Btn, InputText } from '@nightshadeui/components';

app.component('Btn', Btn);
app.component('InputText', InputText);
```

Or register them all: `standardComponents`. `@nightshadeui/components/css` still links every component's CSS at once. The `nightshade` package bundles the styles and the components.

| Component | Page |
|-----------|------|
| `Btn`, `RouterBtn` | [Button](/components/button) |
| `Badge` | [Badge](/components/badge) |
| `Chip` | [Chip](/components/chip) |
| `Hint` | [Hint](/components/hint) |
| `InputBase`, `InputText`, `InputTextarea`, `InputSelect`, `InputGroup` | [Text inputs](/components/inputs) |
| `Toggle`, `Checkbox`, `FieldLabel` | [Toggle and checkbox](/components/toggle) |
| `Slider` | [Slider](/components/slider) |
| `HGroup`, `VGroup`, `Filler`, `ToolPanel`, `Tab` | [Layout](/components/layout) |
| `Bubble`, `ContextPopup`, `Tooltip` (and `v-tooltip`), `ModalOverlay`, `BaseMenu`, `ContextMenu` | [Overlays and menus](/components/overlays) |
