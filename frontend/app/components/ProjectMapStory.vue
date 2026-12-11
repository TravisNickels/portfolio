<script setup lang="ts">
// A project whose point is mapping how work really moved before building the
// system to run it, told as a picture: the title and figures, one process as
// a swimlane (who handles it, and where it gets sent back), what was mapped
// and how it was built, the original maps where they survive, then the lesson.
// Used by a project whose content has a `mapStory`.
import SwimlaneDiagram from './SwimlaneDiagram.vue'

interface MapStory {
  kind: string
  hook: string
  stats: { value: string; label: string }[]
  mapTitle: string
  mapLead: string
  /** What SwimlaneDiagram draws; its own props say each part. */
  swimlane: InstanceType<typeof SwimlaneDiagram>['$props']['swimlane']
  mappedTitle: string
  mapped: { name: string; what: string }[]
  builtTitle: string
  built: string[]
  mapsTitle?: string
  /** The original drawings, under public/; `alt` says what each shows. */
  maps?: { label: string; src: string; alt: string }[]
  lesson: string
}

defineProps<{ title: string; story: MapStory; stack: string[] }>()

const baseUrl = useRuntimeConfig().app.baseURL
</script>

<template>
  <div class="space-y-14">
    <section>
      <NuxtLink to="/projects" class="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent">
        <span aria-hidden="true">&larr;</span>
        All projects
      </NuxtLink>
      <h1 class="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{{ title }}</h1>
      <p class="mt-3 text-muted">{{ story.kind }}</p>
      <p class="mt-5 max-w-[50ch] text-lg leading-relaxed sm:text-xl">{{ story.hook }}</p>

      <dl class="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
        <div v-for="s in story.stats" :key="s.label" class="stat flex flex-col-reverse justify-end border-l-2 pl-4">
          <dt class="mt-1.5 text-[15px] leading-snug">{{ s.label }}</dt>
          <dd class="text-2xl font-bold tracking-tight whitespace-nowrap text-ink min-[400px]:text-3xl sm:text-4xl">{{ s.value }}</dd>
        </div>
      </dl>
    </section>

    <section>
      <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
        <span class="h-px w-6 bg-accent" aria-hidden="true" />
        {{ story.mapTitle }}
      </h2>
      <p class="mt-3 max-w-[64ch] text-[17px] leading-relaxed">{{ story.mapLead }}</p>
      <SwimlaneDiagram class="surface-card mt-6 p-4 sm:p-5" :swimlane="story.swimlane" />
    </section>

    <div class="grid gap-12 lg:grid-cols-2 lg:gap-14">
      <section>
        <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
          <span class="h-px w-6 bg-accent" aria-hidden="true" />
          {{ story.mappedTitle }}
        </h2>
        <ul class="mt-4">
          <li v-for="m in story.mapped" :key="m.name" class="border-t border-line py-3.5">
            <span class="block font-semibold text-ink">{{ m.name }}</span>
            <span class="mt-0.5 block leading-relaxed">{{ m.what }}</span>
          </li>
        </ul>
      </section>

      <section>
        <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
          <span class="h-px w-6 bg-accent" aria-hidden="true" />
          {{ story.builtTitle }}
        </h2>
        <ul class="mt-4 space-y-3">
          <li v-for="b in story.built" :key="b" class="flex gap-3 leading-relaxed">
            <span class="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {{ b }}
          </li>
        </ul>
      </section>
    </div>

    <section v-if="story.maps?.length">
      <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
        <span class="h-px w-6 bg-accent" aria-hidden="true" />
        {{ story.mapsTitle }}
      </h2>
      <ul class="mt-5 flex flex-wrap gap-4">
        <li v-for="m in story.maps" :key="m.src" class="w-[min(100%,240px)]">
          <UModal :ui="{ content: 'w-[92vw] h-[88vh] max-w-none' }" :title="m.label" :description="m.alt">
            <button type="button" class="group block w-full cursor-pointer text-left">
              <img
                :src="baseUrl + m.src"
                :alt="m.alt"
                loading="lazy"
                class="h-36 w-full rounded-lg border border-line bg-white object-cover object-left-top transition-colors group-hover:border-accent"
              />
              <span class="mt-2 flex items-center gap-1.5 text-[15px] font-medium text-ink group-hover:text-accent">
                <UIcon name="i-lucide-maximize-2" class="size-4 text-muted" />
                {{ m.label }}
              </span>
            </button>
            <template #body>
              <img :src="baseUrl + m.src" :alt="m.alt" class="mx-auto h-full w-auto max-w-full object-contain" />
            </template>
          </UModal>
        </li>
      </ul>
    </section>

    <ProjectLesson :text="story.lesson" :stack="stack" />
  </div>
</template>

<style scoped>
.stat {
  border-color: var(--color-accent);
}
</style>
