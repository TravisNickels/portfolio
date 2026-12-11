<script setup lang="ts">
// A product told as a picture of the rhythm it runs, one bold shape a section
// and each section a different form, so the eye always has somewhere to land:
// the title beside its figures as tinted tiles, the week as a loop, one post in
// two windows, the architecture, the decisions as a numbered column, then a
// dark card for what came next beside the lesson. Used by a project whose
// content has a `weekStory`.
import WeekLoop from './WeekLoop.vue'
import ArchitectureDiagram from './ArchitectureDiagram.vue'

/** A post as one person sees it, on their own domain; `lang` marks words in another language. */
interface Post {
  label: string
  domain: string
  text: string
  lang?: string
}

interface WeekStory {
  kind: string
  hook: string
  /** What WeekLoop draws under the title; its own props say each part. */
  loop: InstanceType<typeof WeekLoop>['$props']['loop']
  stats: { value: string; label: string }[]
  languagesTitle: string
  languagesLead: string
  /** The same post as it's written and as it's read, each in a window. */
  posts: [Post, Post]
  /** What sits between the two windows. */
  keeps: string
  /** Said on the way in to `keeps`, and on the way out. */
  arrows: [string, string]
  languagesNote: string
  archTitle: string
  archLead: string
  /** What ArchitectureDiagram draws; its own props say each part. */
  architecture: InstanceType<typeof ArchitectureDiagram>['$props']['architecture']
  decisionsTitle: string
  decisions: { title: string; text: string }[]
  /** `highlight`, a phrase of `text`, is drawn in the accent. */
  next: { label: string; title: string; text: string; highlight?: string }
  lesson: string
}

const props = defineProps<{ title: string; story: WeekStory; stack: string[] }>()

/** The next card's text, split around its highlight. */
const next = computed(() => {
  const { text, highlight = '' } = props.story.next
  const at = highlight ? text.indexOf(highlight) : -1
  if (at < 0) return { before: text, highlight: '', after: '' }
  return { before: text.slice(0, at), highlight, after: text.slice(at + highlight.length) }
})
</script>

<template>
  <div>
    <!-- The title beside its figures, as tinted tiles. -->
    <section class="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
      <div>
        <NuxtLink to="/projects" class="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent">
          <span aria-hidden="true">&larr;</span>
          All projects
        </NuxtLink>
        <h1 class="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{{ title }}</h1>
        <p class="mt-3 text-muted">{{ story.kind }}</p>
        <p class="mt-5 max-w-[52ch] text-lg leading-relaxed sm:text-xl">{{ story.hook }}</p>
      </div>

      <dl class="grid grid-cols-2 gap-3">
        <div v-for="s in story.stats" :key="s.label" class="tile flex flex-col-reverse justify-end rounded-2xl p-5 sm:p-6">
          <dt class="mt-2.5 text-[15px] leading-snug">{{ s.label }}</dt>
          <dd class="text-4xl leading-none font-bold tracking-tight whitespace-nowrap text-accent sm:text-[2.75rem]">{{ s.value }}</dd>
        </div>
      </dl>
    </section>

    <!-- The week, as a loop. -->
    <WeekLoop class="mx-auto mt-16 w-full max-w-[700px] sm:mt-20" :loop="story.loop" />

    <!-- One post, in the two windows it's read in. -->
    <section class="mt-24 sm:mt-28">
      <header class="text-center">
        <span class="mx-auto block h-[3px] w-10 rounded-full bg-accent" aria-hidden="true" />
        <h2 class="mt-5 text-[1.75rem] leading-tight font-semibold tracking-tight text-ink sm:text-[2rem]">{{ story.languagesTitle }}</h2>
        <p class="mx-auto mt-3 max-w-[60ch] text-[17px] leading-relaxed sm:text-lg">{{ story.languagesLead }}</p>
      </header>

      <div class="mt-10 grid lg:grid-cols-[minmax(0,1fr)_15rem_minmax(0,1fr)]">
        <template v-for="(p, i) in story.posts" :key="p.domain">
          <div class="post overflow-hidden rounded-2xl border border-line bg-card">
            <div class="flex items-center gap-1.5 border-b border-line bg-elevated px-3.5 py-2.5">
              <span v-for="d in 3" :key="d" class="size-2.5 rounded-full bg-line" aria-hidden="true" />
              <span class="ml-2.5 truncate rounded-full bg-card px-3 py-0.5 font-mono text-xs text-muted">{{ p.domain }}</span>
            </div>
            <div class="px-6 pt-5 pb-7 sm:px-7">
              <div class="flex items-center gap-2.5">
                <span class="avatar size-[30px] rounded-full" aria-hidden="true" />
                <span class="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">{{ p.label }}</span>
              </div>
              <p class="mt-4 text-[1.375rem] leading-tight font-semibold tracking-tight text-ink sm:text-2xl" :lang="p.lang">{{ p.text }}</p>
            </div>
          </div>

          <!-- Between them: the way across, with what the portal keeps at its middle. -->
          <div v-if="i === 0" class="crossing relative grid justify-items-center py-6 text-center lg:grid-rows-[1fr_auto_1fr] lg:px-2.5 lg:py-0">
            <span class="relative self-end bg-surface px-1.5 text-[15px] font-medium text-accent">{{ story.arrows[0] }}</span>
            <span class="relative my-2.5 grid size-16 place-items-center rounded-full bg-accent text-surface ring-8 ring-surface">
              <UIcon name="i-lucide-languages" class="size-7" />
            </span>
            <span class="relative self-start">
              <span class="block bg-surface px-1.5 text-[15px] leading-snug font-semibold text-ink lg:mx-auto lg:max-w-[10rem]">{{ story.keeps }}</span>
              <span class="mt-2 inline-block bg-surface px-1.5 text-[15px] font-medium text-accent">{{ story.arrows[1] }}</span>
            </span>
          </div>
        </template>
      </div>
      <p class="mt-4 text-center text-sm text-muted">{{ story.languagesNote }}</p>
    </section>

    <!-- The architecture, calm. -->
    <section class="mt-24 sm:mt-28">
      <header class="text-center">
        <span class="mx-auto block h-[3px] w-10 rounded-full bg-accent" aria-hidden="true" />
        <h2 class="mt-5 text-[1.75rem] leading-tight font-semibold tracking-tight text-ink sm:text-[2rem]">{{ story.archTitle }}</h2>
        <p class="mx-auto mt-3 max-w-[60ch] text-[17px] leading-relaxed sm:text-lg">{{ story.archLead }}</p>
      </header>
      <ArchitectureDiagram class="mt-10 rounded-[1.375rem] bg-card p-5 sm:p-7" :architecture="story.architecture" />
    </section>

    <!-- The decisions, numbered down one column. -->
    <section class="mt-24 sm:mt-28">
      <header class="text-center">
        <span class="mx-auto block h-[3px] w-10 rounded-full bg-accent" aria-hidden="true" />
        <h2 class="mt-5 text-[1.75rem] leading-tight font-semibold tracking-tight text-ink sm:text-[2rem]">{{ story.decisionsTitle }}</h2>
      </header>
      <ol class="mx-auto mt-10 max-w-[720px] border-b border-line">
        <li
          v-for="(d, i) in story.decisions"
          :key="d.title"
          class="grid grid-cols-[3.75rem_minmax(0,1fr)] border-t border-line py-6 sm:grid-cols-[5.25rem_minmax(0,1fr)] sm:py-7"
        >
          <span class="text-4xl leading-none font-normal tracking-tighter text-accent sm:text-[2.75rem]" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <div>
            <h3 class="text-xl leading-snug font-semibold tracking-tight text-ink sm:text-[1.3125rem]">{{ d.title }}</h3>
            <p class="mt-2 text-[17px] leading-relaxed">{{ d.text }}</p>
          </div>
        </li>
      </ol>
    </section>

    <!-- What came next, dark, beside the lesson. -->
    <div class="mt-24 grid gap-4 sm:mt-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <section class="next-card flex flex-col justify-center rounded-2xl p-7 sm:p-10">
        <p class="font-mono text-[11px] tracking-[0.14em] text-indigo-300 uppercase">{{ story.next.label }}</p>
        <h2 class="mt-3.5 text-2xl font-semibold tracking-tight text-stone-50">{{ story.next.title }}</h2>
        <p class="mt-2.5 text-[17px] leading-relaxed text-stone-300">
          {{ next.before }}<span v-if="next.highlight" class="font-semibold text-amber-300">{{ next.highlight }}</span>{{ next.after }}
        </p>
      </section>
      <ProjectLesson :text="story.lesson" :stack="stack" />
    </div>
  </div>
</template>

<style scoped>
/* The figures: filled with a tint of the accent. */
.tile {
  background: color-mix(in oklab, var(--color-accent) 10%, var(--color-card));
}

/* A window lifts off the page; its author is a tinted circle. The shadow is
   stone-900 in both modes: the ink turns light in dark mode and would glow. */
.post {
  box-shadow: 0 18px 40px -22px rgb(28 25 23 / 0.35);
}

.avatar {
  background: color-mix(in oklab, var(--color-accent) 22%, var(--color-card));
}

/* The way across: a line from one window to the other, behind the disc; down
   the middle when the windows stack. */
.crossing::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(50% - 1px);
  border-left: 2px solid var(--color-accent);
}

@media (min-width: 64rem) {
  .crossing::before {
    top: 50%;
    bottom: auto;
    left: 0;
    right: 0;
    border-left: 0;
    border-top: 2px solid var(--color-accent);
  }
}

/* The next card stays dark in both modes, as the band that opens other
   projects does: stone-900 in light mode, lifted a step and outlined in dark. */
.next-card {
  background: #1c1917;
}

.dark .next-card {
  background: var(--color-elevated);
  box-shadow: inset 0 0 0 1px var(--color-line);
}
</style>
