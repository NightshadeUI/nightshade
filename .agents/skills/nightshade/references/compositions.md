# Composing controls

These Vue template examples use standard controls from `@nightshadeui/components`. Register the components used
by the template, or install `standardComponents` once. The bindings belong to the view, controller or manager that
owns the interaction. [Component setup and defaults](components.md#using-the-standard-components)

## A preference with a description

`digest` is a boolean. Clicking either the switch or the text toggles the native input.
`FieldLabel` shares its typography with the label above an `InputText`. Style `.FieldLabel` in the app stylesheet
to change both. The description uses prose leading and stays outside the clickable label.

```vue
<VGroup gap="0-5">
    <HGroup tagName="label">
        <Toggle v-model="digest" activeTone="primary" />
        <FieldLabel>Weekly digest</FieldLabel>
    </HGroup>
    <Hint>Get one email on Monday with the stories you bookmarked.</Hint>
</VGroup>
```

The same row works with `Checkbox` for membership in a selection, such as selecting a message in an inbox.
Use one native input per label.

## A message composer

Render `InputBase` as a variable-height form when a textarea and its actions share a frame. Give the
textarea an accessible name and remove its own chrome. The frame supplies the border and focus ring.
The native textarea keeps its multiline editing behavior. Here the Clear button resets the local draft,
and the form submits it through the view’s `sendMessage` method.

```vue
<InputBase tagName="form" :fixedHeight="false" :round="false" @submit.prevent="sendMessage">
    <VGroup class="ComposerBody" gap="1">
        <textarea v-model="message" aria-label="Message" class="MessageInput prose" rows="2" />
        <HGroup justify="space-between">
            <Btn type="button" label="Clear" size="s" ghost :disabled="!message" @click="message = ''" />
            <Btn type="submit" label="Send" size="s" tone="primary" :disabled="!message.trim()" />
        </HGroup>
    </VGroup>
</InputBase>
```

```css
.ComposerBody {
    width: 100%;
    min-width: 0;
}

.MessageInput {
    width: 100%;
    border: 0;
    outline: 0;
    padding: 0;
    background: transparent;
    color: inherit;
    font-family: inherit;
    font-size: inherit;
    resize: vertical;
}
```

## A period selector for data cards

Render the cards for `period`, initially `'Week'`. `InputGroup` joins adjacent edges. The size context applies to
both buttons. Give both options `outline` and omit `ghost` so each uses its tone's border color.
Mark the selected period with the primary tone and expose its pressed state with `aria-pressed`.

```vue
<InputGroup class="input-size-s" role="group" aria-label="Reporting period">
    <Btn
        v-for="option in ['Week', 'Month']"
        :key="option"
        type="button"
        :label="option"
        :aria-pressed="period === option"
        :tone="period === option ? 'primary' : undefined"
        outline
        @click="period = option" />
</InputGroup>
```
