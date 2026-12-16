<template>
    <div class="ConfirmationExample">
        <Btn
            ref="action"
            :label="archived ? 'Restore draft' : 'Archive draft'"
            outline
            :aria-haspopup="archived ? undefined : 'dialog'"
            @click="changeStatus" />
        <ContextPopup
            v-if="confirming"
            anchorRef="action"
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
                <strong id="archive-title">
                    Archive this draft?
                </strong>
                <Hint
                    id="archive-detail"
                    text="Move the field guide proposal to Archive. You can restore it later." />
                <HGroup justify="end">
                    <Btn
                        ref="cancel"
                        label="Cancel"
                        outline
                        @click="closePopup" />
                    <Btn
                        ref="archive"
                        label="Archive"
                        tone="primary"
                        @click="archiveDraft" />
                </HGroup>
            </VGroup>
        </ContextPopup>
    </div>
</template>

<script>
export default {

    data() {
        return {
            archived: false,
            confirming: false,
        };
    },

    methods: {
        changeStatus() {
            if (this.archived) {
                this.archived = false;
            } else {
                this.confirming = true;
            }
        },

        archiveDraft() {
            this.archived = true;
            this.closePopup();
        },

        closePopup() {
            this.confirming = false;
            this.$nextTick(() => this.$refs.action.$el.focus());
        },

        cycleFocus(event) {
            const { archive, cancel } = this.$refs;
            const next = event.target === cancel.$el ? archive : cancel;
            next.$el.focus();
        },
    },

};
</script>

<style scoped>
.Confirmation {
    width: min(260px, calc(100vw - var(--sp4)));
    padding: var(--sp2);
}
</style>
