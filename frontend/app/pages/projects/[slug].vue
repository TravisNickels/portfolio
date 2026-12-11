<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug

// Simple loader: read JSON from content folder
const project = await import(`~/content/projects/${slug}.json`).then((m) => m.default)
</script>

<template>
  <!-- Every project is told as a picture: its content file has one of `story`, `deviceStory`, `flowStory`, `mapStory` or `weekStory`, and that picks the component. -->
  <ProjectStory v-if="project.story" :title="project.title" :story="project.story" :stack="project.stack" />
  <ProjectDeviceStory v-else-if="project.deviceStory" :title="project.title" :story="project.deviceStory" :stack="project.stack" />
  <ProjectFlowStory v-else-if="project.flowStory" :title="project.title" :story="project.flowStory" :stack="project.stack" />
  <ProjectMapStory v-else-if="project.mapStory" :title="project.title" :story="project.mapStory" :stack="project.stack" />
  <ProjectWeekStory v-else-if="project.weekStory" :title="project.title" :story="project.weekStory" :stack="project.stack" />
</template>
