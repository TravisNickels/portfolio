<script setup lang="ts">
import type { ProjectCardItem } from '~/components/ProjectList.vue'
import agenticAiPractice from '~/content/projects/agenticaipractice.json'
import projectTracker from '~/content/projects/multifacilityprojecttracker.json'
import erPhysicianBilling from '~/content/projects/erphysicianbilling.json'
import badDebtTracker from '~/content/projects/baddebttracker.json'
import chargeReconciliation from '~/content/projects/dailychargereconciliation.json'
import creadorasDeExito from '~/content/projects/creadorasdeexito.json'
import onDeviceVision from '~/content/projects/ondevicecomputervision.json'
import clientManager from '~/content/projects/clientmanagerdemo.json'

type Stat = { value: string; label: string }
type Told = { kind: string; stats: Stat[] }

// A project's card comes from its content file: `card.summary` is its line,
// and `card.stats` picks which of its page's figures it shows, by position,
// so each figure is written once.
type Source = {
  slug: string
  title: string
  card: { summary: string; stats: number[] }
  story?: Told
  deviceStory?: Told
  flowStory?: Told
  mapStory?: Told
  weekStory?: Told
}

function toCard(p: Source, variant?: ProjectCardItem['variant']): ProjectCardItem {
  const told = p.story ?? p.deviceStory ?? p.flowStory ?? p.mapStory ?? p.weekStory
  return {
    slug: p.slug,
    title: p.title,
    kind: told?.kind ?? '',
    summary: p.card.summary,
    stats: p.card.stats.map((i) => told?.stats[i]).filter((s): s is Stat => s !== undefined),
    variant,
  }
}

// The AI practice leads; the hospital work follows, the workflow mapping
// first; a practice project closes the list.
const projects = [
  toCard(agenticAiPractice, 'featured'),
  toCard(projectTracker),
  toCard(erPhysicianBilling),
  toCard(badDebtTracker),
  toCard(chargeReconciliation),
  toCard(creadorasDeExito),
  toCard(onDeviceVision),
  toCard(clientManager, 'muted'),
]
</script>

<template>
  <div class="space-y-12">
    <SectionHeader
      eyebrow="Selected work"
      title="Projects"
      subtitle="The AI system I work with first, then the systems I built for hospitals, teams and clients, then a practice project."
    />

    <ProjectList :items="projects" />
  </div>
</template>
