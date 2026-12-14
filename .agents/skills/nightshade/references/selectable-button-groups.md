# Selectable button groups

- `InputGroup` joins adjacent edges. The size class applies to the whole group.
- `role="group"` and `aria-label` name the choices together. A visible heading can supply `aria-labelledby` instead.
- Every `Btn` uses `tint` without `outline` or `ghost`. Explicit false props override app defaults that enable either.
- One condition drives both `aria-pressed` and `tone`. Selected buttons use `primary`, all others use `base`.
- `type="button"` keeps selection independent of form submission.

## Single selection

- `period` holds one value, initially `'Week'`. Clicking Month replaces it with `'Month'`.
- Clicking the selected period leaves it selected.

```vue
<InputGroup class="input-size-s" role="group" aria-label="Reporting period">
    <Btn
        v-for="option in ['Week', 'Month']"
        :key="option"
        type="button"
        :label="option"
        tint
        :tone="period === option ? 'primary' : 'base'"
        :aria-pressed="period === option"
        @click="period = option" />
</InputGroup>
```

## Multiple selection

- `visible` holds one boolean per feature, for example `{ Labels: true, Grid: true, Legend: false }`.
- Clicking Grid changes only `visible.Grid`. Any number of features can be on, including none.

```vue
<InputGroup class="input-size-s" role="group" aria-label="Chart features">
    <Btn
        v-for="(enabled, feature) in visible"
        :key="feature"
        type="button"
        :label="feature"
        tint
        :tone="enabled ? 'primary' : 'base'"
        :aria-pressed="enabled"
        @click="visible[feature] = !enabled" />
</InputGroup>
```
