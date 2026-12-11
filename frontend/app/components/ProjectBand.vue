<script setup lang="ts">
// The dark band that opens a project told as a picture: the title and hook on
// one side, the figures on the other.
defineProps<{
  title: string
  kind: string
  hook: string
  stats: { value: string; label: string }[]
  /** A line under the figures, for what they need said about them. */
  note?: string
}>()
</script>

<template>
  <section class="band grid gap-10 rounded-2xl p-7 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:p-14">
    <div>
      <NuxtLink
        to="/projects"
        class="inline-flex items-center gap-1.5 text-sm text-stone-400 transition-colors hover:text-amber-300 focus-visible:outline-amber-300"
      >
        <span aria-hidden="true">&larr;</span>
        All projects
      </NuxtLink>
      <h1 class="mt-6 text-4xl font-semibold tracking-tight text-stone-50 sm:text-5xl">{{ title }}</h1>
      <p class="mt-3 text-stone-400">{{ kind }}</p>
      <p class="mt-5 max-w-[46ch] text-lg leading-relaxed text-stone-200 sm:text-xl">{{ hook }}</p>
    </div>

    <div>
      <dl class="grid grid-cols-2 gap-3">
        <div
          v-for="s in stats"
          :key="s.label"
          class="flex flex-col-reverse justify-end rounded-xl border border-white/[0.12] bg-white/[0.06] p-4 sm:p-5"
        >
          <dt class="mt-2 text-[15px] leading-snug text-stone-300">{{ s.label }}</dt>
          <dd class="text-4xl font-bold tracking-tight whitespace-nowrap text-amber-300 sm:text-5xl">{{ s.value }}</dd>
        </div>
      </dl>
      <p v-if="note" class="mt-4 text-sm text-stone-400">{{ note }}</p>
    </div>
  </section>
</template>

<style scoped>
/* The band stays dark in both modes. Light mode uses stone-900, the same as
   the ink; dark mode lifts it a step off the page and outlines it. */
.band {
  background: #1c1917;
}

.dark .band {
  background: var(--color-elevated);
  box-shadow: inset 0 0 0 1px var(--color-line);
}
</style>
