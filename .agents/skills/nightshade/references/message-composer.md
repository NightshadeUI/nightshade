# Message composer

- `InputBase tagName="form"` gives the textarea and actions one border and focus ring.
- `:fixedHeight="false"` lets the frame grow with the textarea. The textarea keeps its native editing behavior.
- `message` holds the draft string. Clear resets it locally. Only Send submits the form to `sendMessage`.
- The textarea has an accessible name and prose line height. The frame shows focus with `:focus-within`.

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
