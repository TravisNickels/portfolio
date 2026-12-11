<script setup lang="ts">
// One change seen from both ends: the app in two browser windows, a client
// saved in the first and arriving in the second, with the trip in between
// drawn as one line through the services. Solid is the part you wait for,
// dashed the part that runs in the background; the same trace ID rides on
// each message. Wide screens put the windows side by side with the line
// beneath them; narrow ones stack them with the line running down between.
type Stop = { name: string; tech: string }

const props = defineProps<{
  screens: {
    description: string
    app: string
    listTitle: string
    rows: string[]
    active: string
    form: { title: string; fields: { label: string; value: string }[]; button: string }
    saved: string
    toast: string
    from: { label: string; caption: string }
    to: { label: string; caption: string }
    wait: string
    background: string
    /** The services in the order the change reaches them; the messages ride between the 1st and 2nd, and the 3rd and 4th. */
    stops: Stop[]
    messages: [string, string]
    traceId: string
  }
}>()

// The wide line's geometry, in its own units (1000 across): where it leaves
// the first window, each stop, and where it climbs into the second.
const X0 = 70
const X1 = 950
const stopX = [230, 390, 550, 710, 870]
const messageX = [(stopX[0]! + stopX[1]!) / 2, (stopX[2]! + stopX[3]!) / 2]
/** How long a section label runs: its mono type is 10.5 units with 0.12em tracking, so each letter takes 7.56. */
const labelLength = (text: string) => text.length * 7.56 - 1.26

/** The narrow line, top to bottom: a label, a stop or a message, in order. */
const rail = computed(() => {
  const [s0, s1, s2, s3, s4] = props.screens.stops
  const [m0, m1] = props.screens.messages
  return [
    { kind: 'label', text: props.screens.wait, solid: true },
    { kind: 'stop', stop: s0, solid: true },
    { kind: 'label', text: props.screens.background, solid: false },
    { kind: 'message', text: m0, solid: false },
    { kind: 'stop', stop: s1, solid: false },
    { kind: 'stop', stop: s2, solid: false },
    { kind: 'message', text: m1, solid: false },
    { kind: 'stop', stop: s3, solid: false },
    { kind: 'stop', stop: s4, solid: false },
  ] as { kind: 'label' | 'stop' | 'message'; text?: string; stop?: Stop; solid: boolean }[]
})
</script>

<template>
  <figure>
    <div role="img" :aria-label="screens.description" class="grid lg:grid-cols-2 lg:gap-x-6">
      <!-- The first screen: a client being saved. -->
      <div class="flex flex-col">
        <p class="flex items-baseline gap-2.5">
          <span class="end-badge grid size-6 shrink-0 translate-y-0.5 place-items-center self-start rounded-full text-xs font-semibold">1</span>
          <span>
            <span class="block font-semibold text-ink">{{ screens.from.label }}</span>
            <span class="block text-[15px] leading-snug">{{ screens.from.caption }}</span>
          </span>
        </p>
        <div class="window mt-3 overflow-hidden rounded-xl border border-line bg-card lg:mt-auto">
          <div class="flex items-center gap-1.5 border-b border-line bg-elevated px-3 py-2">
            <span v-for="n in 3" :key="n" class="dot size-2.5 rounded-full" />
            <span class="ml-2 truncate text-xs text-muted">{{ screens.app }}</span>
          </div>
          <div class="relative h-[250px] p-4 text-[13px]">
            <p class="text-[15px] font-semibold text-ink">{{ screens.listTitle }}</p>
            <ul class="mt-2.5 grid gap-1.5 opacity-50">
              <li v-for="r in screens.rows" :key="r" class="row flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5">
                <span class="text-ink">{{ r }}</span>
                <span class="pill rounded-full px-1.5 text-[10.5px]">{{ screens.active }}</span>
              </li>
            </ul>
            <div class="modal absolute inset-x-3 top-9 rounded-lg border border-line bg-card p-3.5 sm:inset-x-6">
              <p class="font-semibold text-ink">{{ screens.form.title }}</p>
              <div class="mt-2.5 grid grid-cols-2 gap-2">
                <p v-for="(f, i) in screens.form.fields" :key="f.label" :class="{ 'col-span-2': i === 2 }">
                  <span class="block text-[11px] text-muted">{{ f.label }}</span>
                  <span class="field mt-0.5 block truncate rounded border border-line px-2 py-1 text-ink">{{ f.value }}</span>
                </p>
              </div>
              <p class="mt-3 flex items-center justify-end gap-1.5">
                <span class="press rounded-md px-2.5 py-1 font-medium">{{ screens.form.button }}</span>
                <UIcon name="i-lucide-mouse-pointer-2" class="size-4 -translate-x-3 translate-y-2.5 text-ink" />
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Narrow screens: the trip runs down between the two windows. -->
      <ol class="rail mx-auto my-2 w-full max-w-[420px] lg:hidden">
        <li v-for="(r, i) in rail" :key="i" class="grid grid-cols-[28px_minmax(0,1fr)] gap-3">
          <span class="relative" :class="r.solid ? 'seg-solid' : 'seg-dashed'">
            <span v-if="r.kind === 'stop'" class="stop-dot absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full" />
          </span>
          <span class="py-1.5">
            <span v-if="r.kind === 'label'" class="eyebrow block" :class="r.solid ? 'text-accent' : 'text-muted'">{{ r.text }}</span>
            <span v-else-if="r.kind === 'stop'" class="flex flex-wrap items-baseline gap-x-2">
              <span class="font-semibold text-ink">{{ r.stop?.name }}</span>
              <span class="font-mono text-xs text-muted">{{ r.stop?.tech }}</span>
            </span>
            <span v-else class="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span class="text-ink">{{ r.text }}</span>
              <span class="trace-chip rounded-md px-1.5 py-px text-accent">{{ screens.traceId }}</span>
            </span>
          </span>
        </li>
        <li class="grid grid-cols-[28px_minmax(0,1fr)] gap-3" aria-hidden="true">
          <span class="seg-dashed relative h-5">
            <UIcon name="i-lucide-chevron-down" class="absolute -bottom-2 left-1/2 size-5 -translate-x-1/2 text-accent" />
          </span>
        </li>
      </ol>

      <!-- The second screen: the same client arriving. -->
      <div class="flex flex-col">
        <p class="flex items-baseline gap-2.5">
          <span class="end-badge grid size-6 shrink-0 translate-y-0.5 place-items-center self-start rounded-full text-xs font-semibold">2</span>
          <span>
            <span class="block font-semibold text-ink">{{ screens.to.label }}</span>
            <span class="block text-[15px] leading-snug">{{ screens.to.caption }}</span>
          </span>
        </p>
        <div class="window mt-3 overflow-hidden rounded-xl border border-line bg-card lg:mt-auto">
          <div class="flex items-center gap-1.5 border-b border-line bg-elevated px-3 py-2">
            <span v-for="n in 3" :key="n" class="dot size-2.5 rounded-full" />
            <span class="ml-2 truncate text-xs text-muted">{{ screens.app }}</span>
          </div>
          <div class="relative h-[250px] p-4 text-[13px]">
            <p class="text-[15px] font-semibold text-ink">{{ screens.listTitle }}</p>
            <ul class="mt-2.5 grid gap-1.5">
              <li class="row arrived flex items-center gap-2 rounded-md px-2.5 py-1.5">
                <span class="font-medium text-ink">{{ screens.saved }}</span>
                <span class="pill rounded-full px-1.5 text-[10.5px]">{{ screens.active }}</span>
              </li>
              <li v-for="r in screens.rows" :key="r" class="row flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5">
                <span class="text-ink">{{ r }}</span>
                <span class="pill rounded-full px-1.5 text-[10.5px]">{{ screens.active }}</span>
              </li>
            </ul>
            <p class="toast absolute top-3 right-3 flex max-w-[75%] items-center gap-2 rounded-md bg-card px-2.5 py-2 text-[12.5px] text-ink">
              <UIcon name="i-lucide-info" class="size-4 shrink-0 text-accent" />
              {{ screens.toast }}
            </p>
          </div>
        </div>
      </div>

      <!-- Wide screens: the trip runs beneath, out of the first window and up into the second. -->
      <svg class="hidden w-full lg:col-span-2 lg:block" viewBox="0 0 1000 132" aria-hidden="true">
        <defs>
          <marker id="two-screens-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" class="ts-head" />
          </marker>
        </defs>

        <text :x="X0 + 12" y="12" class="ts-section ts-section-wait">{{ screens.wait.toUpperCase() }}</text>
        <line :x1="X0 + 12" y1="20" :x2="X0 + 12 + labelLength(screens.wait)" y2="20" class="ts-line ts-thin" />
        <text :x="stopX[0]! + 16" y="12" class="ts-section">{{ screens.background.toUpperCase() }}</text>
        <line :x1="stopX[0]! + 16" y1="20" :x2="stopX[0]! + 16 + labelLength(screens.background)" y2="20" class="ts-line ts-thin ts-dashed ts-still" />

        <path :d="`M${X0} 0 V74 H${stopX[0]}`" class="ts-line" />
        <path :d="`M${stopX[0]} 74 H${X1} V4`" class="ts-line ts-dashed" marker-end="url(#two-screens-arrow)" />

        <g v-for="(mx, i) in messageX" :key="`m${i}`">
          <rect :x="mx - 44" y="29" width="88" height="19" rx="5" class="ts-chip" />
          <text :x="mx" y="42.5" text-anchor="middle" class="ts-chip-text">{{ screens.traceId }}</text>
          <text :x="mx" y="64" text-anchor="middle" class="ts-message">{{ screens.messages[i] }}</text>
        </g>

        <g v-for="(st, i) in screens.stops" :key="`s${i}`">
          <circle :cx="stopX[i]" cy="74" r="7" class="ts-stop" />
          <text :x="stopX[i]" y="102" text-anchor="middle" class="ts-name">{{ st.name }}</text>
          <text :x="stopX[i]" y="121" text-anchor="middle" class="ts-tech">{{ st.tech }}</text>
        </g>
      </svg>
    </div>
  </figure>
</template>

<style scoped>
/* Solid accent: the part you wait for. Dashed accent: the part that runs in
   the background, its dashes moving the way the change goes (still for anyone
   who asks the system for less motion). */
.window {
  box-shadow: 0 18px 40px -28px rgb(28 25 23 / 0.45);
}

.dot {
  background: color-mix(in oklab, var(--color-muted) 45%, transparent);
}

.pill {
  background: color-mix(in oklab, var(--color-muted) 14%, transparent);
  color: var(--color-muted);
}

.modal {
  box-shadow: 0 16px 36px -18px rgb(28 25 23 / 0.5);
}

.field {
  background: var(--color-card);
}

.press {
  background: var(--color-accent);
  color: var(--color-card);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--color-accent) 30%, transparent);
}

.arrived {
  background: color-mix(in oklab, var(--color-accent) 12%, var(--color-card));
  border: 1px solid color-mix(in oklab, var(--color-accent) 50%, transparent);
}

.toast {
  border: 1px solid var(--color-line);
  border-left: 3px solid var(--color-accent);
  box-shadow: 0 12px 28px -16px rgb(28 25 23 / 0.5);
}

.end-badge {
  background: var(--color-accent);
  color: var(--color-card);
}

.trace-chip {
  background: color-mix(in oklab, var(--color-accent) 10%, var(--color-card));
}

/* The narrow line: each row draws its own piece of it. */
.seg-solid::before,
.seg-dashed::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(50% - 1.25px);
  border-left: 2.5px solid var(--color-accent);
}

.seg-dashed::before {
  border-left-style: dashed;
}

.stop-dot {
  background: var(--color-card);
  border: 2.5px solid var(--color-accent);
}

/* The wide line. */
.ts-line {
  fill: none;
  stroke: var(--color-accent);
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ts-thin {
  stroke-width: 1.5;
}

.ts-dashed {
  stroke-dasharray: 7 6;
  animation: ts-flow 1.6s linear infinite;
}

.ts-still {
  animation: none;
}

@keyframes ts-flow {
  to {
    stroke-dashoffset: -13;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ts-dashed {
    animation: none;
  }
}

.ts-head {
  fill: var(--color-accent);
}

.ts-stop {
  fill: var(--color-card);
  stroke: var(--color-accent);
  stroke-width: 2.5;
}

.ts-section {
  font: 500 10.5px var(--font-mono, ui-monospace, monospace);
  letter-spacing: 0.12em;
  fill: var(--color-muted);
}

.ts-section-wait {
  fill: var(--color-accent);
}

.ts-chip {
  fill: color-mix(in oklab, var(--color-accent) 10%, var(--color-card));
}

.ts-chip-text {
  font: 11px var(--font-mono, ui-monospace, monospace);
  fill: var(--color-accent);
}

.ts-message {
  font: 12px var(--font-mono, ui-monospace, monospace);
  fill: var(--color-ink);
}

.ts-name {
  font-size: 15px;
  font-weight: 600;
  fill: var(--color-ink);
}

.ts-tech {
  font: 11.5px var(--font-mono, ui-monospace, monospace);
  fill: var(--color-muted);
}
</style>
