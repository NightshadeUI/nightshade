<template>
    <InputBase
        tagName="form"
        aria-label="Compose a message"
        class="ChatComposer"
        :fixedHeight="false"
        :round="false"
        flat
        @submit.prevent="sendMessage">
        <VGroup
            class="ComposerBody"
            gap="1">
            <textarea
                ref="textarea"
                v-model="draft"
                class="MessageInput prose"
                aria-label="Message"
                placeholder="Message the editorial desk…"
                rows="2"
                @keydown.enter="handleEnter" />
            <HGroup
                v-if="attachment"
                class="Attachment"
                gap="0-5">
                <span class="Filename nowrap">
                    {{ attachment.name }}
                </span>
                <Btn
                    type="button"
                    icon="fas fa-xmark"
                    aria-label="Remove attachment"
                    size="xs"
                    square
                    ghost
                    @click="attachment = null" />
            </HGroup>
            <HGroup justify="space-between">
                <Btn
                    type="button"
                    label="Attach file"
                    icon="fas fa-paperclip"
                    size="s"
                    outline
                    @click="$refs.file.click()" />
                <input
                    ref="file"
                    type="file"
                    hidden
                    @change="pickFile" />
                <Btn
                    type="submit"
                    label="Send"
                    icon="fas fa-arrow-up"
                    iconPos="right"
                    size="s"
                    tone="primary"
                    :disabled="!canSend" />
            </HGroup>
        </VGroup>
    </InputBase>
</template>

<script>
export default {

    emits: ['send'],

    data() {
        return {
            draft: '',
            attachment: null,
        };
    },

    computed: {
        canSend() {
            return Boolean(this.draft.trim() || this.attachment);
        },
    },

    methods: {
        handleEnter(event) {
            if (event.isComposing || event.shiftKey) {
                return;
            }
            event.preventDefault();
            this.sendMessage();
        },

        pickFile(event) {
            const [file] = event.target.files;
            if (file) {
                this.attachment = file;
            }
            event.target.value = '';
            this.$refs.textarea.focus();
        },

        sendMessage() {
            if (!this.canSend) {
                return;
            }
            this.$emit('send', {
                text: this.draft.trim(),
                file: this.attachment,
            });
            this.draft = '';
            this.attachment = null;
            this.$refs.textarea.focus();
        },
    },

};
</script>

<style scoped>
.ComposerBody {
    width: 100%;
    min-width: 0;
    padding-block: var(--sp0-5);
}

.MessageInput {
    width: 100%;
    min-height: var(--sp5);
    max-height: var(--sp24);
    field-sizing: content;
    resize: vertical;
    border: 0;
    outline: 0;
    padding: var(--sp0-5) 0;
    background: transparent;
    color: inherit;
    font-family: inherit;
    font-size: inherit;
}

.Attachment {
    align-self: flex-start;
    max-width: 100%;
    padding-inline-start: var(--sp1);
    border-radius: var(--radius-m);
    background: var(--surface-shade);
}

.Filename {
    min-width: 0;
    font-size: var(--font-size-s);
}
</style>
