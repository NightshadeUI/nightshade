<template>
    <form
        class="ProfileExample"
        @submit.prevent="submitProfile">
        <HGroup
            align="end"
            gap="4">
            <VGroup>
                <div
                    class="Portrait tone-secondary"
                    aria-hidden="true">
                    <img
                        v-if="photoUrl"
                        :src="photoUrl"
                        alt="" />
                    <span v-else>
                        {{ initials }}
                    </span>
                </div>
                <Btn
                    type="button"
                    label="Upload photo"
                    size="s"
                    outline
                    icon="fas fa-upload"
                    @click="$refs.photo.click()" />
                <input
                    ref="photo"
                    type="file"
                    accept="image/*"
                    hidden
                    @change="pickPhoto" />
            </VGroup>
            <VGroup class="flex-1">
                <InputText
                    v-model="profile.name"
                    label="Display name"
                    labelStyle="text" />
                <HGroup>
                    <InputText
                        v-model="profile.email"
                        class="flex-1"
                        label="Email address"
                        type="email"
                        labelStyle="text" />
                    <InputText
                        v-model="profile.location"
                        class="flex-1"
                        label="Location"
                        labelStyle="text" />
                </HGroup>
            </VGroup>
        </HGroup>
        <VGroup gap="0-5">
            <HGroup justify="space-between">
                <FieldLabel>
                    Weekly reading goal
                </FieldLabel>
                <span class="text-s">
                    {{ profile.weeklyGoal }} {{ profile.weeklyGoal === 1 ? 'story' : 'stories' }}
                </span>
            </HGroup>
            <Slider
                v-model="profile.weeklyGoal"
                aria-label="Weekly reading goal, in stories"
                :min="1"
                :max="14"
                :step="1"
                tone="primary" />
        </VGroup>
        <fieldset class="Preferences">
            <legend>
                Notifications
            </legend>
            <HGroup
                tagName="label"
                justify="space-between">
                <FieldLabel>
                    Email me when I’m mentioned
                </FieldLabel>
                <Toggle
                    v-model="profile.mentions"
                    activeTone="primary" />
            </HGroup>
            <HGroup
                tagName="label"
                justify="space-between">
                <FieldLabel>
                    Send a weekly digest
                </FieldLabel>
                <Toggle
                    v-model="profile.digest"
                    activeTone="primary" />
            </HGroup>
        </fieldset>
        <HGroup
            class="Actions"
            wrap>
            <Btn
                type="submit"
                label="Submit"
                tone="primary"
                :disabled="!editor.dirty || !editor.isValid()" />
            <Btn
                type="button"
                label="Cancel"
                outline
                :disabled="!editor.dirty"
                @click="cancelChanges" />
            <Hint
                role="status"
                class="text-s"
                :text="editor.dirty ? 'Unsaved changes' : notice" />
        </HGroup>
    </form>
</template>

<script>
import { ProfileEditor } from '../../controllers/ProfileEditor.js';

export default {

    data() {
        return {
            editor: new ProfileEditor(),
            photoUrl: '',
            notice: '',
        };
    },

    computed: {
        profile() {
            return this.editor.draft;
        },

        initials() {
            return this.profile.name.trim().split(/\s+/).slice(0, 2).map(word => word.charAt(0)).join('') || '·';
        },
    },

    watch: {
        'profile.photo'(photo) {
            this.releasePhoto();
            this.photoUrl = photo ? URL.createObjectURL(photo) : '';
        },
    },

    beforeUnmount() {
        this.releasePhoto();
    },

    methods: {
        pickPhoto(event) {
            const [file] = event.target.files;
            if (file) {
                this.profile.photo = file;
            }
            event.target.value = '';
        },

        releasePhoto() {
            if (this.photoUrl) {
                URL.revokeObjectURL(this.photoUrl);
            }
        },

        async submitProfile() {
            if (await this.editor.apply()) {
                this.notice = 'Profile saved.';
            }
        },

        cancelChanges() {
            this.editor.discardChanges();
            this.notice = 'Changes discarded.';
        },
    },

};
</script>

<style scoped>
.ProfileExample {
    display: grid;
    gap: var(--sp3);
    width: min(100%, 560px);
    container-type: inline-size;
}

.Portrait {
    display: grid;
    place-items: center;
    height: var(--sp12);
    overflow: hidden;
    border-radius: var(--radius-l);
    background: var(--tone-tint);
    color: var(--tone-tint-text);
    font: 400 var(--font-size-xl) var(--font-alt);
}

.Portrait img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.Preferences {
    display: grid;
    gap: var(--sp1-5);
    min-width: 0;
    padding: var(--sp1-5) 0 0;
    border: 0;
    line-height: var(--line-height-prose);
}

.Preferences legend {
    font-weight: var(--font-weight-bold);
}

.Preferences .Toggle {
    flex-shrink: 0;
}

.Actions {
    border-top: 1px solid var(--border-base);
    padding-top: var(--sp2);
}

@container (max-width: 420px) {
    .Identity {
        grid-template-columns: max-content minmax(0, 1fr);
        grid-template-areas:
            "photo name"
            "photo email"
            "photo location";
        column-gap: var(--sp1-5);
    }
}
</style>
