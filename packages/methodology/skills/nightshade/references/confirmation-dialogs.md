# Confirmation dialogs

`ContextPopup` positions a confirmation next to the button that opened it. The view owns visibility and focus.
The parent handles the confirmed action.

## Anchor and dismissal

- `ModalOverlay` inside `ContextPopup` teleports to an existing `<div id="overlays"></div>` in the app shell.
- `anchorRef` names the trigger's template ref. `anchorEl` accepts a DOM element directly.
- `v-if` mounts the popup while `confirming` is true. Escape and outside clicks emit `hide`.
- Cancel and `hide` share the same close path. Only Archive emits the action.

```vue
<template>
    <Btn
        ref="trigger"
        type="button"
        label="Archive draft"
        outline
        aria-haspopup="dialog"
        @click="confirming = true" />
    <ContextPopup
        v-if="confirming"
        anchorRef="trigger"
        align="center"
        @ready="$refs.cancel.$el.focus()"
        @hide="closePopup">
        <VGroup
            class="Confirmation"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="archive-title"
            aria-describedby="archive-detail"
            gap="2"
            @keydown.tab.prevent="cycleFocus">
            <strong id="archive-title">Archive this draft?</strong>
            <Hint id="archive-detail" text="You can restore it later from Archive." />
            <HGroup justify="end">
                <Btn ref="cancel" type="button" label="Cancel" outline @click="closePopup" />
                <Btn ref="archive" type="button" label="Archive" tone="primary" @click="confirmArchive" />
            </HGroup>
        </VGroup>
    </ContextPopup>
</template>

<script>
export default {
    emits: ['archive'],

    data() {
        return { confirming: false };
    },

    methods: {
        confirmArchive() {
            this.closePopup();
            this.$emit('archive');
        },

        closePopup() {
            this.confirming = false;
            this.$nextTick(() => this.$refs.trigger?.$el.focus());
        },

        cycleFocus(event) {
            const { cancel, archive } = this.$refs;
            const next = event.target === cancel.$el ? archive : cancel;
            next.$el.focus();
        },
    },
};
</script>

<style scoped>
.Confirmation {
    width: min(var(--sp32), calc(100vw - var(--sp4)));
    padding: var(--sp2);
}
</style>
```

## Focus and accessible names

- The question names the dialog and the hint describes the consequence. IDs are unique among open dialogs.
- `ready` fires after the popup renders its content. Cancel receives initial focus.
- With exactly two buttons, Tab and Shift+Tab both move to the other button. More controls need a full focus cycle.
- Focus returns to the trigger after the popup unmounts. If archiving removes the trigger, the parent moves
  focus to a surviving control such as the next draft.
