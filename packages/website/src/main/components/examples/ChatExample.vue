<template>
    <section
        class="ChatExample"
        aria-label="Editorial desk chat">
        <HGroup
            class="RoomHeader"
            gap="1-5">
            <span
                class="RoomMark tone-secondary"
                aria-hidden="true">
                #
            </span>
            <VGroup gap="0-5">
                <SectionTitle>
                    Editorial desk
                </SectionTitle>
                <Hint
                    class="text-s"
                    text="Jules Park and Mara Ellis" />
            </VGroup>
        </HGroup>
        <VGroup
            ref="thread"
            class="Thread"
            role="log"
            aria-label="Messages"
            gap="2">
            <div
                v-for="(message, index) in messages"
                :key="index"
                class="Turn"
                :class="{ 'Turn-own': message.own }">
                <div class="Byline">
                    <strong>
                        {{ message.own ? 'You' : 'Jules Park' }}
                    </strong>
                    <time :datetime="message.time">
                        {{ message.time }}
                    </time>
                </div>
                <div class="Message prose">
                    <span v-if="message.text">
                        {{ message.text }}
                    </span>
                    <a
                        v-if="message.url"
                        class="File"
                        :href="message.url"
                        :download="message.filename">
                        <i
                            class="fas fa-paperclip"
                            aria-hidden="true" />
                        {{ message.filename }}
                    </a>
                </div>
            </div>
        </VGroup>
        <ChatComposer
            class="Composer"
            @send="postMessage" />
    </section>
</template>

<script>
import ChatComposer from './partials/ChatComposer.vue';

export default {

    components: { ChatComposer },

    data() {
        return {
            messages: [
                {
                    text: 'Which photo should open the field guide?',
                    own: false,
                    time: '10:14',
                },
                {
                    text: 'The footbridge at first light. The wider crop shows where the trail begins.',
                    own: true,
                    time: '10:16',
                },
                {
                    text: 'Agreed. Could you send me that crop?',
                    own: false,
                    time: '10:17',
                },
            ],
        };
    },

    beforeUnmount() {
        for (const message of this.messages) {
            if (message.url) {
                URL.revokeObjectURL(message.url);
            }
        }
    },

    methods: {
        postMessage({ text, file }) {
            this.messages.push({
                text,
                own: true,
                time: new Date().toTimeString().slice(0, 5),
                filename: file?.name,
                url: file ? URL.createObjectURL(file) : undefined,
            });
            this.$nextTick(() => {
                const thread = this.$refs.thread.$el;
                thread.scrollTop = thread.scrollHeight;
            });
        },
    },

};
</script>

<style scoped>
.ChatExample {
    width: 100%;
    min-width: 0;
}

.RoomHeader {
    padding: var(--sp2) var(--sp3);
    border-bottom: 1px solid var(--border-base);
}

.RoomMark {
    display: grid;
    place-items: center;
    width: var(--sp5);
    height: var(--sp5);
    border-radius: var(--radius-m);
    background: var(--tone-tint);
    color: var(--tone-tint-text);
    font: 400 var(--font-size-xl) / 1 var(--font-alt);
}

.Thread {
    max-height: 340px;
    overflow-y: auto;
    padding: var(--sp3);
}

.Turn {
    align-self: flex-start;
    max-width: min(85%, 360px);
}

.Turn-own {
    align-self: flex-end;
}

.Byline {
    display: flex;
    align-items: baseline;
    gap: var(--sp1);
    margin-block-end: var(--sp0-5);
    font-size: var(--font-size-s);
}

.Byline time {
    font-size: var(--font-size-xs);
    font-variant-numeric: tabular-nums;
    color: var(--text-subtle);
}

.Turn-own .Byline {
    justify-content: flex-end;
}

.Message {
    padding: var(--sp1-5) var(--sp2);
    border-radius: 0 var(--radius-l) var(--radius-l);
    background: var(--surface-shade);
    overflow-wrap: anywhere;
    white-space: pre-wrap;
}

.Turn-own .Message {
    border-radius: var(--radius-l) 0 var(--radius-l) var(--radius-l);
    background: var(--color-secondary-50, var(--surface-shade));
}

.File {
    display: block;
    text-decoration: underline;
}

.Message span + .File {
    margin-top: var(--sp1);
}

.Composer {
    margin: 0 var(--sp2) var(--sp2);
}
</style>
