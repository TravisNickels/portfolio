<script setup lang="ts">
import onDeviceVision from '~/content/projects/ondevicecomputervision.json'
import agenticAiPractice from '~/content/projects/agenticaipractice.json'
import creadorasDeExito from '~/content/projects/creadorasdeexito.json'
import projectTracker from '~/content/projects/multifacilityprojecttracker.json'
import clientManager from '~/content/projects/clientmanagerdemo.json'

const projects = [
  { ...agenticAiPractice, variant: 'featured' as const },
  onDeviceVision,
  creadorasDeExito,
  projectTracker,
  { ...clientManager, variant: 'muted' as const },
]
</script>

<template>
  <div class="space-y-12">
    <SectionHeader
      eyebrow="Selected work"
      title="Projects"
      subtitle="Applied AI first, then shipped products and the internal platforms behind them, then a reference implementation of the patterns underneath."
    />

    <ProjectGrid :items="projects" />
  </div>
</template>
