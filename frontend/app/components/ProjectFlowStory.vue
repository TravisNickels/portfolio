<script setup lang="ts">
// A project whose point is how a change moves between services, told as a
// picture: the title and figures, the app in two windows with one change
// saved in the first and arriving in the second (the trip between drawn
// beneath, with the trace ID it carries), then that trip up close one part at
// a time, then what was done on purpose (chosen over what, left out until it's
// needed, and why). Used by a project whose content has a `flowStory`.
import FlowCloseUps from './FlowCloseUps.vue'
import TwoScreensDiagram from './TwoScreensDiagram.vue'

interface FlowStory {
  kind: string
  hook: string
  stats: { value: string; label: string }[]
  flowTitle: string
  flowLead: string
  /** What TwoScreensDiagram draws; its own props say each part. */
  screens: InstanceType<typeof TwoScreensDiagram>['$props']['screens']
  traceNote: string
  /** What FlowCloseUps draws; its own props say each part. */
  closeUps: InstanceType<typeof FlowCloseUps>['$props']['closeUps']
  purposeTitle: string
  chose: { title: string; choseLabel: string; overLabel: string; whyLabel: string; items: { chose: string; over: string; why: string }[] }
  leftOut: { title: string; items: { icon: string; what: string; why: string }[] }
  next: string
  lesson: string
  link?: { label: string; href: string }
}

defineProps<{ title: string; story: FlowStory; stack: string[] }>()
</script>

<template>
  <div class="space-y-14">
    <section class="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
      <div>
        <NuxtLink to="/projects" class="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent">
          <span aria-hidden="true">&larr;</span>
          All projects
        </NuxtLink>
        <h1 class="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{{ title }}</h1>
        <p class="mt-3 text-muted">{{ story.kind }}</p>
        <p class="mt-5 max-w-[46ch] text-lg leading-relaxed sm:text-xl">{{ story.hook }}</p>
      </div>

      <dl class="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 lg:grid-cols-2">
        <div v-for="s in story.stats" :key="s.label" class="stat flex flex-col-reverse justify-end border-l-2 pl-4">
          <dt class="mt-1.5 text-[15px] leading-snug">{{ s.label }}</dt>
          <dd class="text-3xl font-bold tracking-tight whitespace-nowrap text-ink sm:text-4xl">{{ s.value }}</dd>
        </div>
      </dl>
    </section>

    <section>
      <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
        <span class="h-px w-6 bg-accent" aria-hidden="true" />
        {{ story.flowTitle }}
      </h2>
      <p class="mt-3 max-w-[62ch] text-[17px] leading-relaxed">{{ story.flowLead }}</p>

      <TwoScreensDiagram class="mt-8" :screens="story.screens" />
      <p class="mt-5 flex max-w-[70ch] items-start gap-2.5 text-[15px]">
        <UIcon name="i-lucide-fingerprint" class="mt-1 size-[18px] shrink-0 text-accent" />
        {{ story.traceNote }}
      </p>
    </section>

    <FlowCloseUps :close-ups="story.closeUps" />

    <section>
      <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
        <span class="h-px w-6 bg-accent" aria-hidden="true" />
        {{ story.purposeTitle }}
      </h2>

      <h3 class="mt-6 text-[17px] font-semibold text-ink">{{ story.chose.title }}</h3>
      <div class="mt-3 overflow-hidden rounded-xl border border-line bg-card">
        <!-- The column heads, wide screens only; each row also names its parts for narrow screens and screen readers. -->
        <p class="eyebrow hidden grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)] gap-4 border-b border-line px-5 py-3 text-muted lg:grid" aria-hidden="true">
          <span>{{ story.chose.choseLabel }}</span>
          <span>{{ story.chose.overLabel }}</span>
          <span>{{ story.chose.whyLabel }}</span>
        </p>
        <ul>
          <li
            v-for="c in story.chose.items"
            :key="c.chose"
            class="grid gap-3 border-line p-4 not-first:border-t sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center lg:gap-4"
          >
            <p class="chip-chose flex items-start gap-2 rounded-lg px-3 py-2 text-[15px] leading-snug font-medium text-ink">
              <UIcon name="i-lucide-check" class="mt-0.5 size-[18px] shrink-0 text-accent" />
              {{ c.chose }}
            </p>
            <p class="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span class="text-sm text-muted lg:sr-only">{{ story.chose.overLabel }}</span>
              <span class="chip-over flex items-start gap-2 rounded-lg px-3 py-2 text-[15px] leading-snug text-muted">
                <UIcon name="i-lucide-circle-slash" class="mt-0.5 size-[18px] shrink-0" />
                {{ c.over }}
              </span>
            </p>
            <p class="text-[15px] leading-relaxed">
              <span class="font-semibold text-ink lg:sr-only">{{ story.chose.whyLabel }}:</span>
              {{ c.why }}
            </p>
          </li>
        </ul>
      </div>

      <h3 class="mt-8 text-[17px] font-semibold text-ink">{{ story.leftOut.title }}</h3>
      <ul class="mt-3 grid gap-3 sm:grid-cols-2">
        <li v-for="l in story.leftOut.items" :key="l.what" class="surface-card grid grid-cols-[40px_minmax(0,1fr)] gap-3 p-4 sm:p-5">
          <span class="left-out-icon grid size-10 place-items-center rounded-full">
            <UIcon :name="l.icon" class="size-5" />
          </span>
          <span>
            <span class="block leading-snug font-semibold text-ink">{{ l.what }}</span>
            <span class="mt-1 block text-[15px] leading-snug">{{ l.why }}</span>
          </span>
        </li>
      </ul>
      <p class="mt-4 flex items-start gap-2.5 text-[15px]">
        <UIcon name="i-lucide-arrow-right" class="mt-1 size-[18px] shrink-0 text-accent" />
        {{ story.next }}
      </p>
    </section>

    <ProjectLesson :text="story.lesson" :stack="stack" :link="story.link" />
  </div>
</template>

<style scoped>
/* The accent marks what was chosen; dashed grey, what was passed over or left
   out. */
.stat {
  border-color: var(--color-accent);
}

.chip-chose {
  background: color-mix(in oklab, var(--color-accent) 12%, var(--color-card));
  border: 1px solid color-mix(in oklab, var(--color-accent) 45%, transparent);
}

.chip-over {
  border: 1px dashed color-mix(in oklab, var(--color-muted) 60%, transparent);
}

.left-out-icon {
  border: 1.5px dashed color-mix(in oklab, var(--color-muted) 70%, transparent);
  color: var(--color-muted);
}
</style>
