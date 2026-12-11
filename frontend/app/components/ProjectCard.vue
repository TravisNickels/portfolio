<script setup lang="ts">
// A project at a glance: what kind of work it is, one line, and two of its
// figures. The tools it used are listed on its own page.
const props = defineProps<{
  title: string
  kind: string
  summary: string
  stats: { value: string; label: string }[]
  slug: string
  variant?: 'featured' | 'default'
}>()

const isFeatured = computed(() => props.variant === 'featured')
</script>

<template>
  <article
    class="group relative flex h-full flex-col overflow-hidden surface-interactive hover:surface-interactive-hover focus-within:surface-interactive-hover"
    :class="isFeatured ? 'p-7 sm:p-9' : 'p-6 sm:p-7'"
  >
    <!-- accent rule reserved for the featured project -->
    <span v-if="isFeatured" class="absolute inset-x-0 top-0 h-0.5 bg-accent" aria-hidden="true" />

    <div class="flex flex-1 flex-col gap-6" :class="isFeatured ? 'lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-10' : ''">
      <div>
        <p class="eyebrow" :class="isFeatured ? 'text-accent' : 'text-muted'">{{ kind }}</p>
        <h3 class="mt-3 font-semibold tracking-tight" :class="isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'">{{ title }}</h3>
        <p class="mt-3 leading-relaxed" :class="isFeatured ? 'max-w-2xl text-lg' : 'text-[15px]'">{{ summary }}</p>
      </div>

      <!-- At the foot of a card, so the figures in cards side by side line up whatever the summary's length. -->
      <dl class="grid grid-cols-2 gap-3" :class="isFeatured ? '' : 'mt-auto'">
        <div v-for="s in stats" :key="s.label" class="flex flex-col-reverse justify-end rounded-lg bg-elevated p-4">
          <dt class="mt-1.5 text-sm leading-snug text-muted">{{ s.label }}</dt>
          <dd class="font-bold tracking-tight whitespace-nowrap text-accent" :class="isFeatured ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'">
            {{ s.value }}
          </dd>
        </div>
      </dl>
    </div>

    <div class="mt-6 pt-1">
      <NuxtLink
        :to="`/projects/${slug}`"
        class="inline-flex items-center gap-1.5 text-sm font-medium text-accent after:absolute after:inset-0 after:rounded-xl after:content-['']"
      >
        View project
        <span class="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>
  </article>
</template>
