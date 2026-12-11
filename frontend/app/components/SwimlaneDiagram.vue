<script setup lang="ts">
// A process as a swimlane: one band per person who handles it, the steps in
// order from left to right, each in its person's band, joined by the normal
// path (solid accent); a step that can send the work back has a dashed red
// line to where it goes (the practice's diagram rule: red for a loop back).
// One step can also drop to an aside, such as a return, in a band of its own.
// Drawn from 1280px up, where its smallest words stay readable; below that,
// the same steps as a list. Never drawn larger than its own size, so a short
// process keeps the same size of words as a long one.

interface Swimlane {
  /** What the drawing shows, for anyone who can't see it. */
  description: string
  normal: string
  back: string
  lanes: { name: string; role: string }[]
  steps: { lane: number; title: string; note?: string; ask?: boolean }[]
  /** `to` is a step's index, or 'aside' for the aside below `from`. */
  backs: { from: number; to: number | 'aside'; label: string; say: string }[]
  aside?: { lane: number; title: string; note?: string; after: string }
}

const props = defineProps<{ swimlane: Swimlane }>()

// The drawing's grid, in viewBox units. Columns leave a clear gap between
// steps, wider than an arrowhead, so every arrow reads as one.
const LANE = 86
const NODE_W = 122
const NODE_H = 46
const COL = 154
const X0 = 96 // the first step's centre, leaving a lead-in arrow

const laneOf = (i: number) => props.swimlane.steps[i]!.lane

// Room above the bands, only for a line back further than the band above,
// which runs over every band.
const TOP = computed(() => (props.swimlane.backs.some((b) => b.to !== 'aside' && laneOf(b.to) < laneOf(b.from) - 1) ? 30 : 0))

const cx = (i: number) => X0 + i * COL
const top = (lane: number) => TOP.value + lane * LANE
const mid = (lane: number) => top(lane) + 52 // below the band's name

const width = computed(() => cx(props.swimlane.steps.length - 1) + NODE_W / 2 + 10)
const height = computed(() => TOP.value + props.swimlane.lanes.length * LANE)

/**
 * The normal path: into the first step, then from each step to the next. In
 * the same band it runs straight across; to another band it leaves the step's
 * bottom, drops into that band and runs across into the next step.
 */
const paths = computed(() => {
  const s = props.swimlane.steps
  const out = [`M2 ${mid(s[0]!.lane)}H${cx(0) - NODE_W / 2 - 2}`]
  for (let i = 0; i < s.length - 1; i++) {
    const a = s[i]!.lane
    const b = s[i + 1]!.lane
    const x1 = cx(i + 1) - NODE_W / 2 - 2
    out.push(a === b ? `M${cx(i) + NODE_W / 2} ${mid(a)}H${x1}` : `M${cx(i)} ${mid(a) + NODE_H / 2}V${mid(b)}H${x1}`)
  }
  return out
})

/**
 * The lines back. To the band just above, the line runs along the top of the
 * step's own band and comes up into the right of the step, clear of the normal
 * path leaving its bottom; further back, it runs above every band and comes
 * down into the step from above. To the aside, it drops straight down.
 */
const backs = computed(() =>
  props.swimlane.backs.map((b) => {
    const from = laneOf(b.from)
    const x = cx(b.from)
    if (b.to === 'aside') {
      const asideLane = props.swimlane.aside!.lane
      const y0 = mid(from) + NODE_H / 2
      const y1 = mid(asideLane) - NODE_H / 2 - 2
      return { d: `M${x} ${y0}V${y1}`, label: b.label, lx: x + 10, ly: (y0 + y1) / 2 + 4, anchor: 'start' }
    }
    const to = laneOf(b.to)
    if (to === from - 1) {
      const y = top(from)
      const entry = cx(b.to) + NODE_W / 2 - 20
      return {
        d: `M${x} ${mid(from) - NODE_H / 2}V${y}H${entry}V${mid(to) + NODE_H / 2 + 2}`,
        label: b.label,
        lx: cx(b.to) + NODE_W / 2 + 14,
        ly: y - 5,
        anchor: 'start',
      }
    }
    // Comes down into the right of the step, clear of its band's name.
    const entry = cx(b.to) + NODE_W / 2 - 12
    return {
      d: `M${x} ${mid(from) - NODE_H / 2}V16H${entry}V${mid(to) - NODE_H / 2 - 2}`,
      label: b.label,
      lx: (entry + x) / 2,
      ly: 11,
      anchor: 'middle',
    }
  }),
)

const asideAt = computed(() => {
  const b = props.swimlane.backs.find((x) => x.to === 'aside')
  return b ? cx(b.from) : 0
})

/** For the list: the lines back from each step, said in full. */
const saysFrom = (i: number) => props.swimlane.backs.filter((b) => b.from === i).map((b) => b.say)
</script>

<template>
  <figure>
    <p class="flex flex-wrap gap-x-6 gap-y-1.5 text-[15px]">
      <span class="inline-flex items-center gap-2"><span class="key-go w-7" aria-hidden="true" />{{ swimlane.normal }}</span>
      <span v-if="swimlane.backs.length" class="inline-flex items-center gap-2">
        <span class="key-back w-7" aria-hidden="true" />{{ swimlane.back }}
      </span>
    </p>

    <svg
      class="mt-4 hidden h-auto w-full xl:block"
      :style="{ maxWidth: `${width}px` }"
      :viewBox="`0 0 ${width} ${height}`"
      role="img"
      :aria-label="swimlane.description"
    >
      <defs>
        <marker id="sl-go" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path class="sl-head-go" d="M0 0 10 5 0 10z" />
        </marker>
        <marker id="sl-back" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path class="sl-head-back" d="M0 0 10 5 0 10z" />
        </marker>
      </defs>

      <g v-for="(l, i) in swimlane.lanes" :key="i">
        <rect :class="i % 2 ? 'sl-band-alt' : 'sl-band'" x="0" :y="top(i)" :width="width" :height="LANE" />
        <line class="sl-sep" x1="0" :x2="width" :y1="top(i)" :y2="top(i)" />
      </g>
      <line class="sl-sep" x1="0" :x2="width" :y1="height - 0.5" :y2="height - 0.5" />

      <path v-for="(d, i) in paths" :key="`go${i}`" class="sl-go" :d="d" marker-end="url(#sl-go)" />

      <g v-for="(b, i) in backs" :key="`back${i}`">
        <path class="sl-back" :d="b.d" marker-end="url(#sl-back)" />
        <text class="sl-back-label" :x="b.lx" :y="b.ly" :text-anchor="b.anchor">{{ b.label }}</text>
      </g>

      <!-- Each band's name, over any line that crosses it, haloed in its band's colour. -->
      <text v-for="(l, i) in swimlane.lanes" :key="`name${i}`" :class="i % 2 ? 'sl-name-alt' : 'sl-name'" x="10" :y="top(i) + 17">
        <tspan class="sl-who">{{ l.name }}</tspan>
        <tspan class="sl-role" dx="7">{{ l.role }}</tspan>
      </text>

      <g v-for="(s, i) in swimlane.steps" :key="`step${i}`">
        <rect :class="s.ask ? 'sl-ask' : 'sl-step'" :x="cx(i) - NODE_W / 2" :y="mid(s.lane) - NODE_H / 2" :width="NODE_W" :height="NODE_H" rx="8" />
        <text class="sl-title" :x="cx(i)" :y="s.note ? mid(s.lane) - 4 : mid(s.lane) + 5">{{ s.title }}</text>
        <text v-if="s.note" class="sl-note" :x="cx(i)" :y="mid(s.lane) + 13">{{ s.note }}</text>
      </g>

      <g v-if="swimlane.aside">
        <rect class="sl-aside" :x="asideAt - NODE_W / 2" :y="mid(swimlane.aside.lane) - NODE_H / 2" :width="NODE_W" :height="NODE_H" rx="8" />
        <text class="sl-title" :x="asideAt" :y="swimlane.aside.note ? mid(swimlane.aside.lane) - 4 : mid(swimlane.aside.lane) + 5">{{ swimlane.aside.title }}</text>
        <text v-if="swimlane.aside.note" class="sl-note" :x="asideAt" :y="mid(swimlane.aside.lane) + 13">{{ swimlane.aside.note }}</text>
        <text class="sl-back-label" :x="asideAt + NODE_W / 2 + 10" :y="mid(swimlane.aside.lane) + 5">{{ swimlane.aside.after }}</text>
      </g>
    </svg>

    <!-- Narrow screens: the same steps, in order, each with who handles it. -->
    <ol class="mt-4 space-y-2.5 xl:hidden">
      <li v-for="(s, i) in swimlane.steps" :key="i" class="grid grid-cols-[92px_minmax(0,1fr)] gap-3">
        <span class="pt-1 font-mono text-[11px] leading-snug tracking-[0.12em] text-muted uppercase">{{ swimlane.lanes[s.lane]?.name }}</span>
        <span class="step-line pl-3">
          <span class="block leading-snug font-medium text-ink">{{ s.title }}</span>
          <span v-if="s.note" class="block text-[14px] leading-snug text-muted">{{ s.note }}</span>
          <span v-for="say in saysFrom(i)" :key="say" class="back-say mt-1 flex items-start gap-1.5 text-[14px] leading-snug">
            <UIcon name="i-lucide-corner-up-left" class="mt-0.5 size-3.5 shrink-0" />
            {{ say }}
          </span>
        </span>
      </li>
    </ol>
  </figure>
</template>

<style scoped>
/* The key. */
.key-go {
  border-top: 2.5px solid var(--color-accent);
}

.key-back {
  border-top: 2px dashed var(--color-back);
}

/* The bands and who they belong to. */
.sl-band {
  fill: var(--color-card);
}

.sl-band-alt {
  fill: color-mix(in oklab, var(--color-muted) 5%, var(--color-card));
}

.sl-sep {
  stroke: var(--color-line);
  stroke-width: 1;
}

.sl-name,
.sl-name-alt {
  paint-order: stroke;
  stroke: var(--color-card);
  stroke-width: 5px;
  stroke-linejoin: round;
}

.sl-name-alt {
  stroke: color-mix(in oklab, var(--color-muted) 5%, var(--color-card));
}

.sl-who {
  font-size: 13px;
  font-weight: 600;
  fill: var(--color-ink);
}

.sl-role {
  font: 11.5px var(--font-mono, ui-monospace, monospace);
  fill: var(--color-muted);
}

/* The steps: a question the work can be sent back from is tinted. */
.sl-step {
  fill: var(--color-card);
  stroke: color-mix(in oklab, var(--color-muted) 45%, transparent);
  stroke-width: 1.2;
}

.sl-ask {
  fill: color-mix(in oklab, var(--color-accent) 12%, var(--color-card));
  stroke: var(--color-accent);
  stroke-width: 1.4;
}

.sl-aside {
  fill: color-mix(in oklab, var(--color-back) 8%, var(--color-card));
  stroke: var(--color-back);
  stroke-width: 1.4;
  stroke-dasharray: 5 4;
}

.sl-title {
  font-size: 14px;
  font-weight: 600;
  fill: var(--color-ink);
  text-anchor: middle;
}

.sl-note {
  font-size: 12.5px;
  fill: var(--color-muted);
  text-anchor: middle;
}

/* The lines. */
.sl-go {
  fill: none;
  stroke: var(--color-accent);
  stroke-width: 2.2;
}

.sl-back {
  fill: none;
  stroke: var(--color-back);
  stroke-width: 1.6;
  stroke-dasharray: 6 5;
}

.sl-head-go {
  fill: var(--color-accent);
}

.sl-head-back {
  fill: var(--color-back);
}

.sl-back-label {
  font-size: 12.5px;
  font-weight: 500;
  fill: var(--color-back);
}

/* The list. */
.step-line {
  border-left: 2.5px solid var(--color-accent);
}

.back-say {
  color: var(--color-back);
}
</style>
