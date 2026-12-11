<script setup lang="ts">
export interface ProjectCardItem {
  slug: string
  title: string
  kind: string
  summary: string
  stats: { value: string; label: string }[]
  variant?: 'featured' | 'default'
}

defineProps<{ items: ProjectCardItem[] }>()
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-2">
    <ProjectCard v-for="p in items" :key="p.slug" v-bind="p" :class="p.variant === 'featured' ? 'lg:col-span-2' : ''" />
  </div>
</template>
