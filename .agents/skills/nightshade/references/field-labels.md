# Field labels

- `HGroup tagName="label"` renders a native `label` around one input and its text.
- `FieldLabel` renders a `span`. Clicking the text activates the input through the enclosing label.
- Both controls emit a boolean through `update:modelValue`. Their default input type is `checkbox`.
- A click handler on the row would duplicate the label's own activation.

## Toggle with a description

- `digest` tracks whether weekly email is on. `activeTone` applies while the switch is on.
- `VGroup` keeps the hint close to the label. The description stays outside the clickable area.

```vue
<VGroup gap="0-5">
    <HGroup tagName="label">
        <Toggle v-model="digest" activeTone="primary" />
        <FieldLabel>Weekly digest</FieldLabel>
    </HGroup>
    <Hint text="Every Monday, one email lists the stories you bookmarked." />
</VGroup>
```

## Independent checkboxes

- Each preference has its own boolean and its own label. Both can be selected.
- [Radio buttons](radio-buttons.md) share one value when the choices exclude each other.

```vue
<VGroup gap="1">
    <HGroup tagName="label">
        <Checkbox v-model="includeComments" activeTone="primary" />
        <FieldLabel>Include comments</FieldLabel>
    </HGroup>
    <HGroup tagName="label">
        <Checkbox v-model="includeAttachments" activeTone="primary" />
        <FieldLabel>Include attachments</FieldLabel>
    </HGroup>
</VGroup>
```

## Shared typography

- Inputs with `labelStyle="text"` also render `FieldLabel`. An app-layer `.FieldLabel` rule styles both uses.
- `Hint` uses subtle text and prose line height for descriptions and empty notices.
- The `text` prop accepts plain text. The default slot accepts inline markup, including links.

```vue
<Hint>No saved searches. <a href="/search">Search the catalog</a> to save one.</Hint>
```
