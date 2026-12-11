<script setup lang="ts">
import rabbitmq from '~/content/impact/rabbitmq.json'
import testing from '~/content/impact/testarchitecture.json'
import research from '~/content/impact/research.json'
import documentation from '~/content/impact/documentation.json'
import design from '~/content/impact/design.json'

const categories = [rabbitmq, testing, research, documentation, design]
</script>

<template>
  <div class="space-y-12">
    <SectionHeader
      eyebrow="Public work"
      title="Open source"
      subtitle="From four years as a software engineer at Particular Software: pull requests, releases, samples and docs anyone can open."
    />

    <div class="grid gap-6 lg:grid-cols-2">
      <ImpactCategory v-for="c in categories" :key="c.title" v-bind="c" />
    </div>
  </div>
</template>
