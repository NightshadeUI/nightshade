# Radio buttons

- `Checkbox` renders a native checkbox by default. `type="radio"` changes the native input and its behavior.
- All options in one group share a `name`. Independent groups in the same form have distinct names.
- `round` and `mark="knob"` draw the circular control and its center. `activeTone` colors the selected option.
- A `fieldset` and `legend` name the group. Each [field label](field-labels.md) activates one radio.

## One selected value

- `frequency` holds one option ID. The initial value `'weekly'` selects the weekly digest.
- Each `Checkbox` still takes a boolean `modelValue`, derived from `frequency === option.id`.
- Only the newly checked radio emits `update:modelValue` on a change. Its ID replaces the previous selection.
- The native `value` is the submitted form value. The selected ID and the boolean play different roles.

```vue
<template>
    <fieldset>
        <legend>Digest frequency</legend>
        <VGroup gap="1">
            <HGroup v-for="option in options" :key="option.id" tagName="label">
                <Checkbox
                    type="radio"
                    name="frequency"
                    :value="option.id"
                    round
                    mark="knob"
                    activeTone="primary"
                    :modelValue="frequency === option.id"
                    @update:modelValue="frequency = option.id" />
                <FieldLabel>{{ option.label }}</FieldLabel>
            </HGroup>
        </VGroup>
    </fieldset>
</template>

<script>
export default {
    data() {
        return {
            frequency: 'weekly',
            options: [
                { id: 'daily', label: 'Daily' },
                { id: 'weekly', label: 'Weekly' },
                { id: 'monthly', label: 'Monthly' },
            ],
        };
    },
};
</script>
```

## Native behavior

- Clicking the selected option keeps it checked. Arrow keys move the selection within the named group.
- The group submits one name and value pair, such as `frequency=weekly`.
- `indeterminate` applies only to checkboxes. A radio has no mixed state.
