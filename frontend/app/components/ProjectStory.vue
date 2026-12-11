<script setup lang="ts">
// A project told as a picture rather than as paragraphs: the figures first,
// then who does what at each step, then the one lesson. Used by a project
// whose content has a `story`; the others keep the written layout.
type Owner = 'me' | 'ai' | 'code'

interface Story {
  kind: string
  hook: string
  stats: { value: string; label: string }[]
  statsNote: string
  steps: { name: string; icon: string; text: string; owner: Owner }[]
  /** `tasks` maps a step's name to what this owner does in it. */
  owners: { id: Owner; name: string; role: string; tasks: Record<string, string> }[]
  /** Optional: how the AI itself is tested, drawn as one tile per test. */
  tests?: Tests
  lesson: string
}

/** `full` and `short` must start the right workflow; `none` must start nothing. */
type TestKind = 'full' | 'short' | 'none'

interface Tests {
  title: string
  lead: string
  groups: { count: number; kind: TestKind; label: string }[]
  examples: { ask: string; kind: TestKind; result: string; verdict: string }[]
  faultsTitle: string
  faults: { icon: string; text: string }[]
}

const props = defineProps<{ title: string; story: Story; stack: string[] }>()

const ownersOf = (step: string) => props.story.owners.filter((o) => o.tasks[step])

// One tile per test, in the order the groups are listed.
const tiles = computed(() => props.story.tests?.groups.flatMap((g) => Array.from({ length: g.count }, () => g.kind)) ?? [])
</script>

<template>
  <div class="space-y-14">
    <ProjectBand :title="title" :kind="story.kind" :hook="story.hook" :stats="story.stats" :note="story.statsNote" />

    <section>
      <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
        <span class="h-px w-6 bg-accent" aria-hidden="true" />
        Who does what
      </h2>

      <!-- Wide screens: the steps across, who does each one down the side. -->
      <div class="mt-6 hidden overflow-hidden rounded-xl border border-line lg:block">
        <table class="board w-full table-fixed border-collapse text-left">
          <colgroup>
            <col class="w-40" />
            <col v-for="st in story.steps" :key="st.name" />
          </colgroup>
          <thead>
            <tr>
              <td class="bg-card" />
              <th v-for="st in story.steps" :key="st.name" scope="col" class="bg-card align-top font-normal" :class="`owner-${st.owner}`">
                <UIcon :name="st.icon" class="owner-ink size-[22px]" />
                <span class="mt-2 block text-base font-semibold text-ink">{{ st.name }}</span>
                <span class="mt-1 block text-[13.5px] leading-snug text-muted">{{ st.text }}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="o in story.owners" :key="o.id" :class="`owner-${o.id}`">
              <th scope="row" class="owner-tint align-middle font-normal">
                <span class="flex items-center gap-2 text-base font-semibold text-ink">
                  <span class="owner-dot size-[11px] shrink-0 rounded-full" aria-hidden="true" />
                  {{ o.name }}
                </span>
                <span class="mt-1 block text-[13.5px] leading-snug text-muted">{{ o.role }}</span>
              </th>
              <td v-for="st in story.steps" :key="st.name" class="bg-card align-middle">
                <span v-if="o.tasks[st.name]" class="owner-chip block rounded-lg px-2.5 py-2 text-sm leading-snug text-ink">
                  {{ o.tasks[st.name] }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Narrow screens: the key, then a card for each step with its owners' parts. -->
      <div class="mt-6 grid gap-3 lg:hidden">
        <ul class="surface-card grid gap-3 p-4 sm:grid-cols-3 sm:p-5" aria-label="Who's who">
          <li v-for="o in story.owners" :key="o.id" :class="`owner-${o.id}`">
            <span class="flex items-center gap-2 font-semibold text-ink">
              <span class="owner-dot size-[11px] shrink-0 rounded-full" aria-hidden="true" />
              {{ o.name }}
            </span>
            <span class="mt-0.5 block text-sm text-muted">{{ o.role }}</span>
          </li>
        </ul>
        <ol class="grid gap-3 sm:grid-cols-2">
          <li v-for="st in story.steps" :key="st.name" class="surface-card p-4 sm:p-5">
            <p class="flex items-center gap-2.5" :class="`owner-${st.owner}`">
              <UIcon :name="st.icon" class="owner-ink size-5 shrink-0" />
              <span class="text-[17px] font-semibold text-ink">{{ st.name }}</span>
            </p>
            <p class="mt-1.5 text-[15px] leading-relaxed">{{ st.text }}</p>
            <ul class="mt-3 flex flex-wrap gap-1.5">
              <li
                v-for="o in ownersOf(st.name)"
                :key="o.id"
                class="owner-chip rounded-lg px-2.5 py-1.5 text-sm leading-snug text-ink"
                :class="`owner-${o.id}`"
              >
                <span class="font-semibold">{{ o.name }}</span>
                {{ o.tasks[st.name] }}
              </li>
            </ul>
          </li>
        </ol>
      </div>
    </section>

    <section v-if="story.tests">
      <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
        <span class="h-px w-6 bg-accent" aria-hidden="true" />
        {{ story.tests.title }}
      </h2>
      <p class="mt-3 max-w-[60ch] text-lg leading-relaxed">{{ story.tests.lead }}</p>

      <div class="mt-6 grid items-center gap-8 lg:grid-cols-2">
        <div>
          <!-- The tiles are the key below drawn to scale; the key carries the words. -->
          <div class="grid max-w-[420px] grid-cols-7 gap-1.5" aria-hidden="true">
            <span v-for="(kind, i) in tiles" :key="i" class="test-tile grid aspect-square place-items-center rounded-lg" :class="`test-${kind}`">
              <UIcon :name="kind === 'none' ? 'i-lucide-circle-slash' : 'i-lucide-check'" class="size-[55%]" />
            </span>
          </div>
          <ul class="mt-4 grid gap-1.5 text-[15px]">
            <li v-for="g in story.tests.groups" :key="g.kind" class="flex items-center gap-2.5">
              <span class="test-tile size-4 shrink-0 rounded" :class="`test-${g.kind}`" aria-hidden="true" />
              <span>
                <b class="font-semibold text-ink">{{ g.count }}</b>
                {{ g.label }}
              </span>
            </li>
          </ul>
        </div>

        <ul class="grid gap-3">
          <li v-for="ex in story.tests.examples" :key="ex.ask" class="surface-card p-4 sm:p-5">
            <p class="text-base leading-snug text-ink">&ldquo;{{ ex.ask }}&rdquo;</p>
            <p class="test-result mt-2.5 flex items-center gap-2 text-[15px] font-semibold" :class="`test-${ex.kind}`">
              <UIcon :name="ex.kind === 'none' ? 'i-lucide-circle-slash' : 'i-lucide-check'" class="size-[18px] shrink-0" />
              {{ ex.result }}
              <span class="font-normal text-muted">{{ ex.verdict }}</span>
            </p>
          </li>
        </ul>
      </div>

      <h3 class="mt-8 text-[17px] font-semibold text-ink">{{ story.tests.faultsTitle }}</h3>
      <ol class="mt-3 grid gap-2 sm:grid-cols-3">
        <li v-for="f in story.tests.faults" :key="f.text" class="fault-step flex items-center gap-2.5 rounded-xl px-3.5 py-3 text-[15px] text-ink">
          <UIcon :name="f.icon" class="size-5 shrink-0" />
          {{ f.text }}
        </li>
      </ol>
    </section>

    <ProjectLesson :text="story.lesson" :stack="stack" />
  </div>
</template>

<style scoped>
/* Each owner sets --c; the helpers below read it. */
.owner-me {
  --c: var(--color-accent);
}

.owner-ai {
  --c: var(--color-ai);
}

.owner-code {
  --c: var(--color-code);
}

.owner-ink {
  color: var(--c);
}

.owner-dot {
  background: var(--c);
}

.owner-tint {
  background: color-mix(in oklab, var(--c) 11%, var(--color-card));
}

.owner-chip {
  background: color-mix(in oklab, var(--c) 14%, var(--color-card));
  border: 1px solid color-mix(in oklab, var(--c) 40%, transparent);
}

/* Inner rules only: the wrapper draws the outer edge and the rounded corners. */
.board th,
.board td {
  border: 1px solid var(--color-line);
  padding: 14px 12px;
}

.board tr > :first-child {
  border-left: 0;
}

.board tr > :last-child {
  border-right: 0;
}

.board thead tr > * {
  border-top: 0;
}

.board tbody tr:last-child > * {
  border-bottom: 0;
}

/* Tests are the AI's, so they wear its colour; the one that must start
   nothing is a dashed grey outline. */
.test-full,
.test-short {
  color: var(--color-ai);
}

.test-none {
  color: var(--color-muted);
}

.test-tile.test-full {
  background: color-mix(in oklab, var(--color-ai) 18%, var(--color-card));
}

.test-tile.test-short {
  background: color-mix(in oklab, var(--color-ai) 8%, var(--color-card));
  border: 1px solid color-mix(in oklab, var(--color-ai) 35%, transparent);
}

.test-tile.test-none {
  background: var(--color-card);
  border: 2px dashed var(--color-muted);
}

/* Planted faults are plain code checking plain code. */
.fault-step {
  background: color-mix(in oklab, var(--color-code) 9%, var(--color-card));
}

.fault-step > :first-child {
  color: var(--color-code);
}
</style>
