<script setup lang="ts">
// A system's parts and how they connect, drawn from boxes and lines the
// content places, kept calm so the eye goes to the shape first: the parts are
// filled boxes, the lines are grey, and a line's style says its kind (solid
// for each request, dashed for scheduled work, dotted for types shared at build
// time). A frame holds parts that deploy together, and is the one tinted block.
// Drawn from 1024px up; below that, the same parts as a list, by group.

type Style = 'background' | 'types'

interface Architecture {
  /** What the drawing shows, for anyone who can't see it. */
  description: string
  key: { request: string; background: string; types: string }
  width: number
  height: number
  /** A part: its box, in viewBox units, and its name with a line or two under it. */
  nodes: { id: string; x: number; y: number; w: number; h: number; title: string; lines: string[]; style?: Style }[]
  /** Boxes that hold parts deployed together, labelled along the bottom. */
  frames: { x: number; y: number; w: number; h: number; label: string }[]
  /** `plain` is a quiet line for something secondary, outside the key. */
  links: { d: string; kind: 'request' | 'background' | 'types' | 'plain' }[]
  /** For the list on narrow screens: the parts by group, in reading order. */
  groups: { name: string; nodes: string[] }[]
}

const props = defineProps<{ architecture: Architecture }>()

const byId = computed(() => new Map(props.architecture.nodes.map((n) => [n.id, n])))
const nodesOf = (ids: string[]) => ids.map((id) => byId.value.get(id)).filter((n) => n !== undefined)
</script>

<template>
  <figure>
    <p class="flex flex-wrap gap-x-6 gap-y-1.5 text-[15px]">
      <span class="inline-flex items-center gap-2"><span class="key-request w-7" aria-hidden="true" />{{ architecture.key.request }}</span>
      <span class="inline-flex items-center gap-2"><span class="key-background w-7" aria-hidden="true" />{{ architecture.key.background }}</span>
      <span class="inline-flex items-center gap-2"><span class="key-types w-7" aria-hidden="true" />{{ architecture.key.types }}</span>
    </p>

    <svg
      class="mt-4 hidden h-auto w-full lg:block"
      :viewBox="`0 0 ${architecture.width} ${architecture.height}`"
      role="img"
      :aria-label="architecture.description"
    >
      <defs>
        <marker v-for="k in ['request', 'background', 'types', 'plain']" :id="`ad-${k}`" :key="k" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path :class="`ad-head-${k}`" d="M0 0 10 5 0 10z" />
        </marker>
      </defs>

      <g v-for="(f, i) in architecture.frames" :key="`frame${i}`">
        <rect class="ad-frame" :x="f.x" :y="f.y" :width="f.w" :height="f.h" rx="12" />
        <text class="ad-frame-label" :x="f.x + f.w / 2" :y="f.y + f.h - 12">{{ f.label.toUpperCase() }}</text>
      </g>

      <path v-for="(l, i) in architecture.links" :key="`link${i}`" :class="`ad-${l.kind}`" :d="l.d" :marker-end="`url(#ad-${l.kind})`" />

      <g v-for="n in architecture.nodes" :key="n.id">
        <rect :class="n.style ? `ad-node-${n.style}` : 'ad-node'" :x="n.x" :y="n.y" :width="n.w" :height="n.h" rx="9" />
        <text class="ad-title" :x="n.x + n.w / 2" :y="n.y + 22">{{ n.title }}</text>
        <text v-for="(l, i) in n.lines" :key="i" class="ad-line" :x="n.x + n.w / 2" :y="n.y + 40 + i * 16">{{ l }}</text>
      </g>
    </svg>

    <!-- Narrow screens: the same parts, by group, each on the line its kind is drawn with. -->
    <div class="mt-5 space-y-5 lg:hidden">
      <section v-for="g in architecture.groups" :key="g.name">
        <h3 class="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">{{ g.name }}</h3>
        <ul class="mt-2 space-y-2.5">
          <li v-for="n in nodesOf(g.nodes)" :key="n.id" :class="n.style ? `rail-${n.style}` : 'rail'" class="pl-3">
            <span class="block leading-snug font-medium text-ink">{{ n.title }}</span>
            <span class="block text-[14px] leading-snug text-muted">{{ n.lines.join(' ') }}</span>
          </li>
        </ul>
      </section>
    </div>
  </figure>
</template>

<style scoped>
/* The key, and the list's rails: one line style for each kind, all grey. */
.key-request {
  border-top: 2px solid var(--color-muted);
}

.key-background {
  border-top: 2px dashed var(--color-muted);
}

.key-types {
  border-top: 2.5px dotted var(--color-muted);
}

.rail {
  border-left: 2px solid var(--color-muted);
}

.rail-background {
  border-left: 2px dashed var(--color-muted);
}

.rail-types {
  border-left: 2.5px dotted var(--color-muted);
}

/* The frame: the one tinted block, its label in the accent. */
.ad-frame {
  fill: color-mix(in oklab, var(--color-accent) 9%, var(--color-card));
}

.ad-frame-label {
  font: 600 10.5px var(--font-mono, ui-monospace, monospace);
  letter-spacing: 0.08em;
  fill: var(--color-accent);
  text-anchor: middle;
}

/* The parts: filled, with no outline, except the two kinds a line style names. */
.ad-node {
  fill: var(--color-elevated);
}

.ad-node-background,
.ad-node-types {
  fill: var(--color-card);
  stroke: var(--color-muted);
}

.ad-node-background {
  stroke-dasharray: 5 4;
  stroke-width: 1.2;
}

.ad-node-types {
  stroke-dasharray: 2 4;
  stroke-width: 1.6;
}

.ad-title {
  font-size: 14.5px;
  font-weight: 600;
  fill: var(--color-ink);
  text-anchor: middle;
}

.ad-line {
  font-size: 12.5px;
  fill: var(--color-muted);
  text-anchor: middle;
}

/* The lines, all grey. */
.ad-request,
.ad-background,
.ad-types,
.ad-plain {
  fill: none;
  stroke: var(--color-muted);
  stroke-width: 1.6;
}

.ad-background {
  stroke-dasharray: 6 5;
}

.ad-types {
  stroke-width: 1.8;
  stroke-dasharray: 2 4;
}

.ad-plain {
  stroke-width: 1.3;
  opacity: 0.7;
}

.ad-head-request,
.ad-head-background,
.ad-head-types,
.ad-head-plain {
  fill: var(--color-muted);
}
</style>

