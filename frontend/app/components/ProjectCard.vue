<script setup lang="ts">
// A project at a glance: what kind of work it is, one line, and two of its
// figures; the tools it used are listed on its own page. The featured project
// is a tinted panel. The rest are ruled rows with their figures in fixed
// columns, so the numbers read straight down the list; the practice project's
// figures are in ink rather than the accent, so it reads as the lesser one.
const props = defineProps<{
  title: string
  kind: string
  summary: string
  stats: { value: string; label: string }[]
  slug: string
  variant?: 'featured' | 'default' | 'muted'
}>()

const isFeatured = computed(() => props.variant === 'featured')
const isMuted = computed(() => props.variant === 'muted')
</script>

<template>
  <article
    v-if="isFeatured"
    class="group relative grid gap-8 rounded-2xl border border-[color-mix(in_oklab,var(--color-accent)_35%,var(--color-line))] bg-[color-mix(in_oklab,var(--color-glow)_12%,var(--color-card))] p-7 transition-colors hover:border-accent sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-6"
  >
    <div>
      <p class="eyebrow text-accent">{{ kind }}</p>
      <h3 class="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{{ title }}</h3>
      <p class="mt-3 max-w-2xl text-lg leading-relaxed">{{ summary }}</p>
    </div>

    <!-- On a phone the figures follow the summary and the link comes last; from lg the figures sit beside both. -->
    <dl class="grid grid-cols-2 gap-6 sm:gap-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
      <div v-for="s in stats" :key="s.label" class="flex flex-col-reverse justify-end">
        <dt class="mt-2 text-sm leading-snug text-muted">{{ s.label }}</dt>
        <dd class="text-5xl font-bold tracking-tight whitespace-nowrap text-accent sm:text-6xl">{{ s.value }}</dd>
      </div>
    </dl>

    <div class="lg:col-start-1 lg:row-start-2">
      <NuxtLink
        :to="`/projects/${slug}`"
        class="inline-flex items-center gap-1.5 text-sm font-medium text-accent after:absolute after:inset-0 after:rounded-2xl after:content-['']"
      >
        View project
        <span class="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>
  </article>

  <article
    v-else
    class="group relative grid gap-y-4 border-t border-line py-8 md:grid-cols-[minmax(0,1fr)_23rem] md:grid-rows-[auto_1fr] md:gap-x-8 md:gap-y-3"
  >
    <div>
      <p class="eyebrow text-muted">{{ kind }}</p>
      <h3 class="mt-2 text-xl font-semibold tracking-tight text-ink transition-colors group-hover:text-accent">{{ title }}</h3>
      <p class="mt-1.5 max-w-[60ch] text-[15px] leading-relaxed">{{ summary }}</p>
    </div>

    <dl class="grid grid-cols-2 gap-x-6 md:col-start-2 md:row-span-2 md:row-start-1 md:gap-x-8">
      <div v-for="s in stats" :key="s.label" class="flex flex-col-reverse justify-end">
        <dt class="mt-2 text-[13.5px] leading-snug text-muted">{{ s.label }}</dt>
        <dd
          class="font-bold tracking-tight whitespace-nowrap"
          :class="isMuted ? 'text-2xl text-ink sm:text-[1.75rem]' : 'text-[1.75rem] text-accent sm:text-[2.125rem]'"
        >
          {{ s.value }}
        </dd>
      </div>
    </dl>

    <div class="md:col-start-1 md:row-start-2">
      <NuxtLink
        :to="`/projects/${slug}`"
        class="inline-flex items-center gap-1.5 text-sm font-medium text-accent after:absolute after:inset-0 after:content-['']"
      >
        View project
        <span class="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>
  </article>
</template>
