---
title: Badge
---

# Badge

<p class="Lead">A short status, count, or unit. A badge uses the minor height of its size, so it fits inside a control of the same size.</p>

<PlaygroundBar />

## Status and counts

<Demo dual stacked>
    <Badge label="Draft" outline />
    <Badge label="Queued" tone="primary" :flat="false" />
    <Badge label="Ready" tone="success" tint />
    <Badge label="On hold" tone="warning" ghost outline />
    <Badge :label="12" tone="primary" round />
</Demo>

`Badge` renders a `div`. Pass text or a number through `label`, or supply content through the default slot.
It also has `before` and `after` slots. Use `tone`, `tint`, `flat`, `outline`, `ghost`, `round` and
`translucent` as you would on a button.

## Inside a button

Place a count in the button’s `after` slot. Use `tagName="span"` for inline markup inside the native button.
Each badge inherits its button’s size. Click a button to add a vote.

<Demo :initial="{ votes: 0 }" v-slot="{ state }">
    <Btn
        v-for="size in ['xs', 's', 'm', 'l', 'xl']"
        :key="size"
        type="button"
        label="Vote"
        :size="size"
        outline
        @click="state.votes++">
        <template #after>
            <Badge tagName="span" :label="state.votes" tone="primary" round />
        </template>
    </Btn>
</Demo>

```vue
<Btn type="button" label="Vote" outline @click="votes++">
    <template #after>
        <Badge tagName="span" :label="votes" tone="primary" round />
    </template>
</Btn>
```

## In a toolbar

Keep the zoom level visible alongside the controls that change it.

<Demo :initial="{ zoom: 100 }" v-slot="{ state }">
    <ToolPanel>
        <Btn label="−" title="Zoom out" aria-label="Zoom out" size="s" square ghost
            :disabled="state.zoom <= 25" @click="state.zoom -= 25" />
        <Badge :label="`${state.zoom}%`" tone="primary" tint />
        <Btn label="+" title="Zoom in" aria-label="Zoom in" size="s" square ghost
            :disabled="state.zoom >= 200" @click="state.zoom += 25" />
    </ToolPanel>
</Demo>

## Inside a field

An `after` slot keeps the unit next to the editable value. The field’s size sets the badge height.

<Demo :initial="{ width: 1920 }" v-slot="{ state }">
    <InputText v-model="state.width" label="Width" type="number" :min="1" size="l">
        <template #after>
            <Badge tagName="span" label="px" tint />
        </template>
    </InputText>
</Demo>
