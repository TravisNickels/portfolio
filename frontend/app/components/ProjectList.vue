<script setup lang="ts">
export interface ProjectCardItem {
  slug: string
  title: string
  kind: string
  summary: string
  stats: { value: string; label: string }[]
  variant?: 'featured' | 'default' | 'muted'
}

const props = defineProps<{ items: ProjectCardItem[] }>()

// The featured project leads as a panel of its own; the rest are one ruled list.
const featured = computed(() => props.items.filter((p) => p.variant === 'featured'))
const rest = computed(() => props.items.filter((p) => p.variant !== 'featured'))
</script>

<template>
  <div>
    <ProjectCard v-for="p in featured" :key="p.slug" v-bind="p" class="mb-10" />
    <div class="border-b border-line">
      <ProjectCard v-for="p in rest" :key="p.slug" v-bind="p" />
    </div>
  </div>
</template>
