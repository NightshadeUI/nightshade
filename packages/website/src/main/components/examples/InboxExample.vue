<template>
    <div class="InboxExample">
        <div class="MailLayout">
            <nav
                class="Folders"
                aria-label="Mail folders">
                <Btn
                    v-for="item in folders"
                    :key="item.name"
                    class="Folder"
                    type="button"
                    size="s"
                    :round="false"
                    :outline="false"
                    :ghost="folder !== item.name"
                    :aria-current="folder === item.name ? 'true' : undefined"
                    @click="openFolder(item.name)">
                    <i
                        :class="item.icon"
                        aria-hidden="true" />
                    <span>
                        {{ item.name }}
                    </span>
                    <span class="Count">
                        {{ counts[item.name] }}
                    </span>
                </Btn>
            </nav>
            <div class="Mailbox">
                <HGroup
                    class="Toolbar"
                    justify="space-between"
                    wrap>
                    <SectionTitle>
                        {{ folder }}
                    </SectionTitle>
                    <Btn
                        size="s"
                        :label="actionLabel"
                        outline
                        :disabled="!selected.length"
                        @click="moveSelected" />
                </HGroup>
                <div class="ColumnHead MailGrid">
                    <Checkbox
                        size="s"
                        :round="false"
                        :modelValue="allSelected"
                        :indeterminate="selected.length > 0 && !allSelected"
                        :disabled="visible.length === 0"
                        :aria-label="`Select all messages in ${folder}`"
                        activeTone="primary"
                        @update:modelValue="selectAll" />
                    <span>
                        Message
                    </span>
                    <span>
                        Topic
                    </span>
                    <span class="Time">
                        Time
                    </span>
                </div>
                <HGroup
                    v-for="mail in visible"
                    :key="mail.id"
                    tagName="label"
                    class="MessageRow MailGrid"
                    :class="{ 'MessageRow-selected': selected.includes(mail.id) }">
                    <Checkbox
                        :modelValue="selected.includes(mail.id)"
                        size="s"
                        :round="false"
                        activeTone="primary"
                        @update:modelValue="selectMessage(mail.id, $event)" />
                    <span class="Summary">
                        <strong>
                            {{ mail.correspondent }}
                        </strong>
                        <span class="Subject">
                            {{ mail.subject }}
                        </span>
                    </span>
                    <Chip
                        class="Topic"
                        tagName="span"
                        :label="mail.topic"
                        :tone="topics[mail.topic]"
                        size="xs"
                        flat
                        :outline="false" />
                    <time
                        class="Time"
                        :datetime="mail.time">
                        {{ mail.time }}
                    </time>
                </HGroup>
                <Hint
                    v-if="!visible.length"
                    class="Empty"
                    :text="`No messages in ${folder}.`" />
                <span
                    class="Announce"
                    role="status">
                    {{ notice }}
                </span>
            </div>
        </div>
    </div>
</template>

<script>
const SAMPLE_MESSAGES = [
    {
        id: 1,
        correspondent: 'Jules Park',
        subject: 'Contact sheet for the field guide',
        topic: 'Photo',
        time: '10:42',
        mailbox: 'Inbox',
    },
    {
        id: 2,
        correspondent: 'Noor Ali',
        subject: 'Margin notes from the north trail',
        topic: 'Copy',
        time: '09:18',
        mailbox: 'Inbox',
    },
    {
        id: 3,
        correspondent: 'Luca Chen',
        subject: 'First proof, pages 12–16',
        topic: 'Proof',
        time: '08:05',
        mailbox: 'Inbox',
    },
    {
        id: 4,
        correspondent: 'Inez Vale',
        subject: 'Two alternate cover crops',
        topic: 'Photo',
        time: '07:50',
        mailbox: 'Inbox',
    },
    {
        id: 5,
        correspondent: 'To Noor Ali',
        subject: 'A new ending for the trail essay',
        topic: 'Copy',
        time: '11:20',
        mailbox: 'Drafts',
    },
    {
        id: 6,
        correspondent: 'To Luca Chen',
        subject: 'Approved captions for the opener',
        topic: 'Proof',
        time: '10:55',
        mailbox: 'Sent',
    },
    {
        id: 7,
        correspondent: 'Jules Park',
        subject: 'Scouting notes from April',
        topic: 'Copy',
        time: '08:30',
        mailbox: 'Inbox',
        archived: true,
    },
];

export default {

    data() {
        return {
            folders: [
                { name: 'Inbox', icon: 'fas fa-inbox' },
                { name: 'Drafts', icon: 'far fa-file-lines' },
                { name: 'Sent', icon: 'far fa-paper-plane' },
                { name: 'Archive', icon: 'fas fa-box-archive' },
            ],
            topics: {
                Photo: 'secondary',
                Copy: undefined,
                Proof: 'primary',
            },
            folder: 'Inbox',
            selected: [],
            notice: '',
            messages: structuredClone(SAMPLE_MESSAGES),
        };
    },

    computed: {
        visible() {
            return this.messages.filter(mail => this.currentFolder(mail) === this.folder);
        },

        counts() {
            const counts = Object.fromEntries(this.folders.map(item => [item.name, 0]));
            for (const mail of this.messages) {
                counts[this.currentFolder(mail)]++;
            }
            return counts;
        },

        allSelected() {
            return this.selected.length > 0 && this.selected.length === this.visible.length;
        },

        actionLabel() {
            const action = this.folder === 'Archive' ? 'Restore' : 'Archive';
            return this.selected.length ? `${action} (${this.selected.length})` : action;
        },
    },

    methods: {
        currentFolder(mail) {
            return mail.archived ? 'Archive' : mail.mailbox;
        },

        openFolder(name) {
            this.folder = name;
            this.selected = [];
            this.notice = '';
        },

        selectAll(checked) {
            this.selected = checked ? this.visible.map(mail => mail.id) : [];
        },

        selectMessage(id, checked) {
            if (checked) {
                this.selected.push(id);
            } else {
                this.selected = this.selected.filter(selected => selected !== id);
            }
        },

        moveSelected() {
            const archive = this.folder !== 'Archive';
            for (const mail of this.visible) {
                if (this.selected.includes(mail.id)) {
                    mail.archived = archive;
                }
            }
            this.notice = `${archive ? 'Archived' : 'Restored'} ${this.selected.length}.`;
            this.selected = [];
        },
    },

};
</script>

<style scoped>
.InboxExample {
    container-type: inline-size;
    width: 100%;
}

.MailLayout {
    display: grid;
    grid-template-columns: minmax(var(--sp16), 24%) minmax(0, 1fr);
}

.Folders {
    display: flex;
    flex-direction: column;
    gap: var(--sp0-5);
    padding-block: var(--sp2);
    border-inline-end: 1px solid var(--border-deep);
    background: var(--surface-shade);
}

.Folder {
    gap: var(--sp1);
    height: var(--sp4);
    padding-inline: var(--sp1-5);
    border-radius: 0;
    color: var(--text-subtle);
}

.Folder i {
    width: var(--sp2);
    font-size: var(--font-size-xs);
    text-align: center;
    color: var(--text-faint);
}

.Folder[aria-current] {
    color: var(--text-base);
    box-shadow: inset 2px 0 var(--color-primary-500);
    font-weight: var(--font-weight-bold);
}

.Count {
    margin-inline-start: auto;
    font-size: var(--font-size-xs);
    font-variant-numeric: tabular-nums;
}

.Toolbar {
    min-height: var(--sp7);
    padding: var(--sp1-5) var(--sp2);
}

.MailGrid {
    display: grid;
    grid-template-columns: var(--sp2) minmax(0, 1fr) var(--sp6) var(--sp5);
    gap: var(--sp1-5);
    align-items: center;
    padding-inline: var(--sp2);
}

.ColumnHead {
    padding-block: var(--sp1);
    border-block: 1px solid var(--border-base);
    color: var(--text-subtle);
    font-size: var(--font-size-xs);
}

.MessageRow {
    padding-block: var(--sp1-5);
    cursor: pointer;
}

.MessageRow + .MessageRow {
    border-block-start: 1px solid var(--border-base);
}

.MessageRow:hover, .MessageRow-selected {
    background: var(--surface-shade);
}

.Summary {
    display: grid;
    gap: var(--sp0-5);
    min-width: 0;
    overflow-wrap: anywhere;
    line-height: var(--line-height-prose);
}

.Subject {
    color: var(--text-subtle);
    font-size: var(--font-size-s);
}

.Topic {
    justify-self: start;
    cursor: inherit;
}

.Time {
    justify-self: end;
    color: var(--text-subtle);
    font-size: var(--font-size-xs);
    font-variant-numeric: tabular-nums;
}

.Empty {
    padding: var(--sp3) var(--sp2);
}

.Announce {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
}

@container (max-width: 520px) {
    .MailLayout {
        grid-template-columns: minmax(0, 1fr);
    }

    .Folders {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 0;
        padding: 0;
        border-inline-end: 0;
        border-block-end: 1px solid var(--border-deep);
    }

    .Folder {
        flex: 1 1 auto;
        justify-content: center;
        padding-inline: var(--sp1);
    }

    .Folder[aria-current] {
        box-shadow: inset 0 -2px var(--color-primary-500);
    }

    .Folder i, .Count {
        display: none;
    }
}

@container (max-width: 360px) {
    .MailGrid {
        gap: var(--sp1);
        padding-inline: var(--sp1);
    }
}
</style>
