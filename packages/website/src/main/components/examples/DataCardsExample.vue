<template>
    <VGroup class="DataCardsExample">
        <HGroup
            justify="space-between"
            wrap>
            <SectionTitle>
                Field guide readership
            </SectionTitle>
            <InputGroup
                class="input-size-s"
                role="group"
                aria-label="Reporting week">
                <Btn
                    v-for="(week, index) in weeks"
                    :key="week"
                    :label="week"
                    tint
                    :tone="index === selected ? 'primary' : 'base'"
                    :aria-pressed="index === selected"
                    @click="selected = index" />
            </InputGroup>
        </HGroup>
        <div class="Cards">
            <article
                v-for="metric in metrics"
                :key="metric.name"
                class="Card"
                :class="`tone-${metric.tone}`">
                <div class="Name">
                    {{ metric.name }}
                </div>
                <strong class="Total">
                    {{ total(metric.weeks[selected]) }}
                </strong>
                <div
                    class="Bars"
                    role="img"
                    :aria-label="`Daily counts, Monday to Sunday: ${metric.weeks[selected].join(', ')}`">
                    <span
                        v-for="(count, day) in metric.weeks[selected]"
                        :key="day"
                        :class="{ Peak: count === Math.max(...metric.weeks[selected]) }"
                        :title="`${days[day]}: ${count}`"
                        :style="{ height: `${100 * count / Math.max(...metric.weeks.flat())}%` }" />
                </div>
            </article>
        </div>
    </VGroup>
</template>

<script>
export default {

    data() {
        return {
            selected: 1,
            weeks: ['Jun 1–7', 'Jun 8–14'],
            days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            metrics: [
                {
                    name: 'Reads',
                    tone: 'primary',
                    weeks: [[52, 48, 61, 76, 80, 68, 57], [62, 84, 72, 96, 108, 93, 88]],
                },
                {
                    name: 'Bookmarks',
                    tone: 'secondary',
                    weeks: [[4, 7, 5, 9, 8, 6, 8], [5, 6, 9, 8, 13, 10, 12]],
                },
                {
                    name: 'New subscribers',
                    tone: 'success',
                    weeks: [[2, 1, 4, 3, 5, 3, 2], [4, 3, 5, 6, 4, 7, 5]],
                },
            ],
        };
    },

    methods: {
        total(counts) {
            let total = 0;
            for (const count of counts) {
                total += count;
            }
            return total;
        },
    },

};
</script>

<style scoped>
.DataCardsExample {
    width: 100%;
}

.Cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr));
    gap: var(--sp1);
}

.Card {
    display: grid;
    grid-template-rows: auto 1fr auto;
    gap: var(--sp1);
    padding: var(--sp2);
    border: 1px solid var(--border-base);
    border-radius: var(--radius-m);
    background: var(--surface-base);
    color: var(--text-base);
}

.Name {
    color: var(--text-subtle);
    font-size: var(--font-size-s);
    line-height: var(--line-height-prose);
}

.Total {
    font: 400 var(--font-size-xl) var(--font-alt);
}

.Bars {
    display: flex;
    align-items: end;
    gap: var(--sp0-5);
    height: var(--sp4);
}

.Bars span {
    flex: 1;
    background: color-mix(in oklab, var(--tone-fill) 40%, var(--surface-base));
    border-radius: var(--radius-s) var(--radius-s) 0 0;
}
.Bars .Peak {
    background: var(--tone-fill);
}
</style>
