<template>
    <span class="FieldLabel prose">
        <slot />
    </span>
</template>

<style scoped>
.FieldLabel {
    --FieldLabel-font-size: var(--font-size-s);

    color: var(--FieldLabel-text);
    font-size: var(--FieldLabel-font-size);
    cursor: pointer;
}
</style>
