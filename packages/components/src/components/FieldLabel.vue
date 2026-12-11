<template>
    <span class="FieldLabel prose">
        <slot />
    </span>
</template>

<style scoped>
.FieldLabel {
    --FieldLabel-font-size: var(--font-size-s);
    --FieldLabel-text: var(--text-subtle);

    color: var(--FieldLabel-text);
    font-size: var(--FieldLabel-font-size);
    letter-spacing: .035em;
    text-transform: uppercase;
}
</style>
