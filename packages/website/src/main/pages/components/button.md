---
title: Button
---

# Button

<p class="Lead">The primitive everything else follows. A button sets the height, padding, radius and focus ring that the rest of the system matches.</p>

<PlaygroundBar active />

## Tones

<Demo>
    <Btn label="base" outline />
    <Btn label="inverse" tone="inverse" />
    <Btn label="primary" tone="primary" />
    <Btn label="secondary" tone="secondary" />
    <Btn label="success" tone="success" />
    <Btn label="warning" tone="warning" />
    <Btn label="danger" tone="danger" />
</Demo>

```html
<Btn label="Save" tone="primary" />
```

## Sizes

<Demo>
    <Btn label="xs" size="xs" tone="primary" />
    <Btn label="s" size="s" tone="primary" />
    <Btn label="m" size="m" tone="primary" />
    <Btn label="l" size="l" tone="primary" />
    <Btn label="xl" size="xl" tone="primary" />
</Demo>

## Styles

<Demo dual>
    <Btn label="Default" tone="primary" />
    <Btn label="Tint" tone="primary" tint />
    <Btn label="Flat" tone="primary" flat />
    <Btn label="Outline" tone="primary" outline />
    <Btn label="Round" tone="primary" round />
    <Btn label="Ghost" tone="primary" ghost />
    <Btn label="Ghost outline" tone="primary" ghost outline />
</Demo>

The base fill matches `--surface-base`. Give a base button on that surface an `outline` so its edge is visible.
On a shaded panel, the same fill can stand on its own.

`ghost` drops the surface and uses the tone's `text` role instead. Combined with `outline`, it's the classic secondary button.

### Partial selection

`tint` uses the same fill and text colors as a chip. Add `flat` to remove the shadows.
For a button that toggles a group of thumbnails, use ghost when none are selected, tint when some are selected,
and the solid fill when all are selected. Expose the same state through `aria-pressed`.

```vue
<Btn
    label="Portrait"
    tone="primary"
    :ghost="mark === 'none'"
    :tint="mark === 'partial'"
    :flat="mark === 'partial'"
    :aria-pressed="mark === 'partial' ? 'mixed' : mark === 'all'"
    @click="togglePortraits" />
```

## Icons

`icon` takes the classes of an icon font; `iconPos` puts it on the `left` or `right`. `square` makes an icon-only button.

<Demo>
    <Btn label="Download" icon="fas fa-download" tone="primary" />
    <Btn label="Next" icon="fas fa-arrow-right" iconPos="right" outline />
    <Btn icon="fas fa-gear" title="Settings" square outline />
    <Btn icon="fas fa-heart" title="Like" tone="danger" square round />
</Demo>

```html
<Btn label="Next" icon="fas fa-arrow-right" iconPos="right" outline />
<Btn icon="fas fa-gear" title="Settings" square outline />
```

## Layout

`block` stretches the button and centers its content. `tagName` renders it as another element, such as a link:

<Demo column>
    <Btn label="Continue" tone="primary" block />
    <Btn tagName="a" href="#layout" label="I am a link" block outline ghost />
</Demo>

## Slots

`before`, the default slot and `after` receive `hover`, `active`, `focus` and `blocked`. The `label` slot replaces only the label.

To pair an action with a count, put a [badge in the button’s `after` slot](/components/badge#inside-a-button).

```html
<Btn tone="primary">
    <template #label>
        Publish <kbd>⌘</kbd><kbd>↵</kbd>
    </template>
</Btn>
```

## RouterBtn

`RouterBtn` is a `Btn` wrapped in Vue Router's `RouterLink`. It takes `to`, and props to apply when the route is active. It needs `vue-router` 4 or 5 in your app (an optional peer dependency), so this site, which runs on VitePress's router, shows it as code only:

```html
<RouterBtn
    to="/settings"
    label="Settings"
    ghost
    :activeProps="{ ghost: false, tone: 'primary' }" />
```

## Every tone and size

Every tone your styles define, at every size, in both schemes. The playground bar above switches the looks and the states of all of them at once.

<Demo dual stacked>
<ToneMatrix />
</Demo>

## Variables

Defaulted on `.Btn` from roles and the size context, the same way every control is written.

| Variable | Default |
|----------|---------|
| `--Btn-size` | `--input-major-height` |
| `--Btn-padding` | `--input-major-padding` |
| `--Btn-gap` | `--input-gap` |
| `--Btn-font-size` | `--input-font-size` |
| `--Btn-radius` | `--radius-m` |
| `--Btn-fill`, `--Btn-fill-top`, `--Btn-fill-bottom` | `--tone-fill`, `--tone-fill-top`, `--tone-fill-bottom` |
| `--Btn-text` | `--tone-fill-text` |
| `--Btn-shadow` | `--tone-shadow` |
