<template>
    <div class="Hint prose color-subtle">
        <slot>
            {{ text }}
        </slot>
    </div>
</template>

<script>
export default {

    props: {
        text: { type: String },
    },

};
</script>
