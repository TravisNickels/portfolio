<script setup lang="ts">
// A rhythm that repeats, drawn as a loop: its stops as filled discs around a
// ring, each with its icon, joined in order by the normal path (solid accent),
// with what it is in the middle. Drawn from 640px up; below that, the same
// stops as a list that says it goes round again.

interface Loop {
  /** What the drawing shows, for anyone who can't see it. */
  description: string
  /** The small label in the middle, and the line under it. */
  centerLabel: string
  center: string
  /** Said under the list on narrow screens, where there's no ring. */
  again: string
  /** `icon` is a Lucide icon, as `i-lucide-<name>`. */
  stops: { name: string; icon: string; lines: string[] }[]
}

const props = defineProps<{ loop: Loop }>()

// The drawing's grid, in viewBox units.
const W = 680
const H = 420
const CX = 340
const CY = 210
const R = 118 // the ring
const DR = 24 // each stop's disc
const ICON = 22 // the icon inside a disc
const HUB = 66 // the circle in the middle

const rad = (a: number) => (a * Math.PI) / 180
const at = (a: number, r = R) => [CX + r * Math.cos(rad(a)), CY + r * Math.sin(rad(a))] as const
const angle = (i: number) => -90 + (i * 360) / props.loop.stops.length
/** Degrees between a stop's centre and the arcs that leave and reach it, so they clear its disc. */
const GAP = ((DR + 9) / R) * (180 / Math.PI)

/** One arc from each stop to the next, clockwise. */
const arcs = computed(() =>
  props.loop.stops.map((_, i) => {
    const [x1, y1] = at(angle(i) + GAP)
    const [x2, y2] = at(angle(i + 1) - GAP)
    return `M${x1.toFixed(1)} ${y1.toFixed(1)}A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`
  }),
)

/**
 * Where each stop sits; where its words go (above the top one, beside the
 * side ones, under the bottom ones); and where its icon goes, as a share of
 * the drawing so it scales with it.
 */
const stops = computed(() =>
  props.loop.stops.map((s, i) => {
    const a = angle(i)
    const [x, y] = at(a)
    const [lx, ly] = at(a, R + DR + 14)
    const cos = Math.cos(rad(a))
    const sin = Math.sin(rad(a))
    const anchor = cos > 0.3 ? 'start' : cos < -0.3 ? 'end' : 'middle'
    const ty = sin < -0.9 ? ly - s.lines.length * 16 - 4 : sin > 0.3 ? ly + 10 : ly - 4
    const place = {
      left: `${((x / W) * 100).toFixed(3)}%`,
      top: `${((y / H) * 100).toFixed(3)}%`,
      width: `${((ICON / W) * 100).toFixed(3)}%`,
    }
    return { ...s, x, y, tx: lx, ty, anchor, place }
  }),
)
</script>

<template>
  <figure>
    <div class="relative hidden sm:block">
      <svg class="block h-auto w-full" :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="loop.description">
        <defs>
          <marker id="wl-go" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
            <path class="wl-head" d="M0 0 10 5 0 10z" />
          </marker>
        </defs>

        <path v-for="(d, i) in arcs" :key="i" class="wl-arc" :d="d" marker-end="url(#wl-go)" />

        <circle class="wl-hub" :cx="CX" :cy="CY" :r="HUB" />
        <text class="wl-center-label" :x="CX" :y="CY - 8">{{ loop.centerLabel.toUpperCase() }}</text>
        <text class="wl-center" :x="CX" :y="CY + 16">{{ loop.center }}</text>

        <g v-for="s in stops" :key="s.name">
          <circle class="wl-disc" :cx="s.x" :cy="s.y" :r="DR" />
          <text class="wl-name" :x="s.tx" :y="s.ty" :text-anchor="s.anchor">{{ s.name }}</text>
          <text v-for="(l, k) in s.lines" :key="k" class="wl-line" :x="s.tx" :y="s.ty + 19 + k * 16" :text-anchor="s.anchor">{{ l }}</text>
        </g>
      </svg>
      <UIcon v-for="s in stops" :key="s.name" :name="s.icon" class="wl-icon" :style="s.place" />
    </div>

    <!-- Narrow screens: the same stops in order, on a rail, then round again. -->
    <ol class="loop-list relative space-y-4 sm:hidden">
      <li v-for="s in loop.stops" :key="s.name" class="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-3">
        <span class="relative grid size-10 place-items-center rounded-full bg-accent text-surface ring-4 ring-surface">
          <UIcon :name="s.icon" class="size-5" />
        </span>
        <span class="pt-0.5">
          <span class="block leading-snug font-semibold text-ink">{{ s.name }}</span>
          <span class="block text-[15px] leading-snug text-muted">{{ s.lines.join(' ') }}</span>
        </span>
      </li>
    </ol>
    <p class="mt-3 flex items-center gap-2 text-[15px] font-medium text-accent sm:hidden">
      <UIcon name="i-lucide-repeat" class="size-4" />
      {{ loop.again }}
    </p>
  </figure>
</template>

<style scoped>
.wl-arc {
  fill: none;
  stroke: var(--color-accent);
  stroke-width: 2.5;
}

.wl-head,
.wl-disc {
  fill: var(--color-accent);
}

.wl-hub {
  fill: var(--color-card);
  stroke: var(--color-line);
  stroke-width: 1.5;
}

.wl-center-label {
  font: 500 11px var(--font-mono, ui-monospace, monospace);
  letter-spacing: 0.12em;
  fill: var(--color-muted);
  text-anchor: middle;
}

.wl-center {
  font-size: 16px;
  font-weight: 600;
  fill: var(--color-ink);
  text-anchor: middle;
}

.wl-name {
  font-size: 18px;
  font-weight: 600;
  fill: var(--color-ink);
}

.wl-line {
  font-size: 14px;
  fill: var(--color-muted);
}

/* An icon over its disc: its left and top are the disc's centre. */
.wl-icon {
  position: absolute;
  height: auto;
  aspect-ratio: 1;
  translate: -50% -50%;
  color: var(--color-surface);
  pointer-events: none;
}

/* The list's rail, behind the discs, from the first to the last. */
.loop-list::before {
  content: '';
  position: absolute;
  top: 1.25rem;
  bottom: 1.25rem;
  left: calc(1.25rem - 1.25px);
  width: 2.5px;
  background: var(--color-accent);
}
</style>
