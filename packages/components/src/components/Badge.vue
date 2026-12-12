<template>
    <component
        :is="resolvedProps.tagName"
        class="Badge"
        :class="[
            resolvedProps.tone && `tone-${resolvedProps.tone}`,
            resolvedProps.size && `input-size-${resolvedProps.size}`,
            {
                'Badge-tint': resolvedProps.tint && !resolvedProps.ghost,
                'Badge-flat': resolvedProps.flat,
                'Badge-outline': resolvedProps.outline,
                'Badge-ghost': resolvedProps.ghost,
                'Badge-round': resolvedProps.round,
                'Badge-translucent': resolvedProps.translucent && !resolvedProps.ghost,
            },
        ]">
        <slot name="before" />
        <slot>
            {{ resolvedProps.label }}
        </slot>
        <slot name="after" />
    </component>
</template>

<script>
import { nightshadeMixin } from '../helpers/props.js';

export default {

    mixins: [nightshadeMixin],

    props: {
        tagName: { type: String, default: 'div' },
        label: { type: [String, Number] },
        tone: { type: String },
        size: { type: String },
        tint: Boolean,
        flat: Boolean,
        outline: Boolean,
        ghost: Boolean,
        round: Boolean,
        translucent: Boolean,
    },

};
</script>

<style scoped>
.Badge {
    --Badge-size: var(--input-minor-height);
    --Badge-padding: var(--input-minor-padding);
    --Badge-gap: var(--input-gap);
    --Badge-font-size: var(--input-font-size);
    --Badge-radius: var(--radius-s);
    --Badge-fill: var(--tone-fill);
    --Badge-fill-top: var(--tone-fill-top);
    --Badge-fill-bottom: var(--tone-fill-bottom);
    --Badge-background: linear-gradient(to bottom, var(--Badge-fill-top), var(--Badge-fill-bottom));
    --Badge-text: var(--tone-fill-text);
    --Badge-border: var(--tone-border);
    --Badge-border-size: 0px;
    --Badge-box-shadow: 0 1px 1px var(--tone-shadow);

    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    box-sizing: border-box;
    height: var(--Badge-size);
    min-width: var(--Badge-size);
    padding: 0 var(--Badge-padding);
    gap: var(--Badge-gap);

    border: var(--Badge-border-size) solid var(--Badge-border);
    border-radius: var(--Badge-radius);
    background: var(--Badge-background);
    box-shadow: var(--Badge-box-shadow);
    color: var(--Badge-text);
    font-size: var(--Badge-font-size);
    font-variant-numeric: tabular-nums;
    line-height: 1;
    text-shadow: none;
    white-space: nowrap;
}

.Badge-tint {
    --Badge-fill: var(--tone-tint);
    --Badge-text: var(--tone-tint-text);
}

.Badge-tint, .Badge-flat {
    --Badge-fill-top: var(--Badge-fill);
    --Badge-fill-bottom: var(--Badge-fill);
}

.Badge-flat {
    --Badge-box-shadow: none;
}

.Badge-outline {
    --Badge-border-size: var(--input-border-size);
}

.Badge-ghost {
    --Badge-background: transparent;
    --Badge-text: var(--tone-text);
    --Badge-border: var(--tone-text);
    --Badge-box-shadow: none;
}

.Badge-round {
    --Badge-radius: calc(.5 * var(--Badge-size));
}

.Badge-translucent {
    --Badge-background: linear-gradient(
        to bottom,
        color-mix(in srgb, var(--Badge-fill-top), transparent var(--translucency-mix-light)),
        color-mix(in srgb, var(--Badge-fill-bottom), transparent var(--translucency-mix-light))
    );
    backdrop-filter: blur(var(--translucency-blur));
}
</style>
