---
title: Hint
---

# Hint

Use a hint for a field description or an empty notice. It applies the subtle text color and prose line height,
so a second line reads comfortably at narrow widths.

<Demo column>
    <Hint text="No archived messages yet." />
    <Hint>Profile photos are visible in the <a href="./examples#chat">team chat</a>.</Hint>
</Demo>

```vue
<Hint :text="description" />
<Hint>Read the <a href="/photo-guide">photo guide</a> before uploading.</Hint>
```

The `text` prop displays plain text. Use the default slot for links, emphasis or other inline content.
