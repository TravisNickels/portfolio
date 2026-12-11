<script setup lang="ts">
// The trip a change takes, one part at a time, beneath the two screens: what
// keeps a change from being lost at the queue, the message pipelines in the
// API and the worker, the order the services start in, and where each part
// is tested. Each part is a few words and one small picture. The colours mean
// what they mean in the two screens above: solid accent is the part you wait
// for, dashed accent the background, dashed grey something stopped.

interface Part {
  where: string
  title: string
  body: string
}

interface CloseUps {
  title: string
  lead: string
  queue: Part & {
    queueLabel: string
    workerLabel: string
    states: { stopped: string; running: string }
    frames: { label: string; caption: string; waiting: number; worker: 'stopped' | 'running' }[]
  }
  pipelines: Part & {
    rows: { label: string; when: string; background: boolean; message: string; steps: string[]; end: string; endIcon: string }[]
  }
  startup: Part & {
    stepLabel: string
    firstLabel: string
    waitsLabel: string
    steps: { services: { name: string; check?: string }[]; waitsFor?: string }[]
  }
  tests: Part & {
    unit: string
    parts: { name: string; icon: string; count: number; kinds: string[] }[]
  }
}

defineProps<{ closeUps: CloseUps }>()
</script>

<template>
  <section>
    <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
      <span class="h-px w-6 bg-accent" aria-hidden="true" />
      {{ closeUps.title }}
    </h2>
    <p class="mt-3 max-w-[62ch] text-[17px] leading-relaxed">{{ closeUps.lead }}</p>

    <div class="mt-8 space-y-10">
      <!-- At the queue: three frames of the worker stopping and coming back. -->
      <article class="part">
        <div>
          <p class="eyebrow text-accent">{{ closeUps.queue.where }}</p>
          <h3 class="mt-2 text-lg font-semibold text-ink">{{ closeUps.queue.title }}</h3>
          <p class="mt-2 text-[15px] leading-relaxed">{{ closeUps.queue.body }}</p>
        </div>
        <ol class="surface-card grid gap-3 p-3 sm:grid-cols-3 sm:p-4">
          <li v-for="(f, i) in closeUps.queue.frames" :key="f.label" class="frame flex flex-col rounded-lg p-3">
            <p class="flex items-baseline gap-2 text-[15px] leading-snug font-semibold text-ink">
              <span class="num font-mono text-xs text-accent">{{ i + 1 }}</span>
              {{ f.label }}
            </p>
            <div class="mt-3 flex items-stretch gap-1.5" aria-hidden="true">
              <div class="queue-box min-w-0 flex-1 rounded-md px-2 py-1.5">
                <p class="eyebrow text-[10px] text-muted">{{ closeUps.queue.queueLabel }}</p>
                <div class="mt-1 flex min-h-6 flex-wrap gap-1">
                  <span v-for="n in f.waiting" :key="n" class="envelope grid size-6 place-items-center rounded">
                    <UIcon name="i-lucide-mail" class="size-3.5" />
                  </span>
                </div>
              </div>
              <UIcon name="i-lucide-arrow-right" class="size-4 shrink-0 self-center text-muted" />
              <div
                class="flex w-[76px] shrink-0 flex-col items-center justify-center rounded-md px-1.5 py-1.5 text-center"
                :class="f.worker === 'running' ? 'worker-on' : 'worker-off'"
              >
                <UIcon :name="f.worker === 'running' ? 'i-lucide-check' : 'i-lucide-circle-pause'" class="size-4" />
                <span class="mt-0.5 text-[12px] leading-tight font-semibold">{{ closeUps.queue.workerLabel }}</span>
                <span class="text-[11px] leading-tight">{{ f.worker === 'running' ? closeUps.queue.states.running : closeUps.queue.states.stopped }}</span>
              </div>
            </div>
            <p class="mt-3 text-[14px] leading-snug">{{ f.caption }}</p>
          </li>
        </ol>
      </article>

      <!-- In the API and the worker: each pipeline as a short line of steps. -->
      <article class="part">
        <div>
          <p class="eyebrow text-accent">{{ closeUps.pipelines.where }}</p>
          <h3 class="mt-2 text-lg font-semibold text-ink">{{ closeUps.pipelines.title }}</h3>
          <p class="mt-2 text-[15px] leading-relaxed">{{ closeUps.pipelines.body }}</p>
        </div>
        <div class="surface-card grid gap-6 p-4 sm:grid-cols-2 sm:p-5">
          <div v-for="row in closeUps.pipelines.rows" :key="row.label">
            <p class="text-[15px] font-semibold text-ink">{{ row.label }}</p>
            <p class="eyebrow mt-1" :class="row.background ? 'text-muted' : 'text-accent'">{{ row.when }}</p>
            <ol class="mt-3" :class="row.background ? 'rail-background' : 'rail-wait'">
              <li class="rail-item">
                <span class="message-chip inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[12px] text-accent">
                  <UIcon name="i-lucide-mail" class="size-3.5" />
                  {{ row.message }}
                </span>
              </li>
              <li v-for="s in row.steps" :key="s" class="rail-item">
                <span class="step-chip inline-block rounded-md px-2.5 py-1 text-[14px] leading-snug text-ink">{{ s }}</span>
              </li>
              <li class="rail-item rail-last">
                <span class="inline-flex items-center gap-1.5 py-1 text-[14px] leading-snug font-semibold text-ink">
                  <UIcon :name="row.endIcon" class="size-4 text-muted" />
                  {{ row.end }}
                </span>
              </li>
            </ol>
          </div>
        </div>
      </article>

      <!-- At start-up: each step a stair higher than the one before. -->
      <article class="part">
        <div>
          <p class="eyebrow text-accent">{{ closeUps.startup.where }}</p>
          <h3 class="mt-2 text-lg font-semibold text-ink">{{ closeUps.startup.title }}</h3>
          <p class="mt-2 text-[15px] leading-relaxed">{{ closeUps.startup.body }}</p>
        </div>
        <ol class="surface-card grid gap-4 p-4 sm:grid-cols-4 sm:items-start sm:gap-3 sm:p-5">
          <li v-for="(s, i) in closeUps.startup.steps" :key="i" class="stair" :style="{ '--step': i }">
            <p class="eyebrow text-accent">{{ closeUps.startup.stepLabel }} {{ i + 1 }}</p>
            <ul class="mt-2 space-y-2">
              <li v-for="svc in s.services" :key="svc.name" class="service rounded-lg px-3 py-2">
                <span class="block text-[15px] leading-snug font-semibold text-ink">{{ svc.name }}</span>
                <span v-if="svc.check" class="mt-0.5 flex items-start gap-1.5 text-[13px] leading-snug">
                  <UIcon name="i-lucide-heart-pulse" class="mt-0.5 size-3.5 shrink-0 text-accent" />
                  {{ svc.check }}
                </span>
              </li>
            </ul>
            <p class="mt-2 text-[13px] leading-snug text-muted">
              {{ s.waitsFor ? `${closeUps.startup.waitsLabel} ${s.waitsFor}` : closeUps.startup.firstLabel }}
            </p>
          </li>
        </ol>
      </article>

      <!-- Across every part: the tests each part has, at its own edge. -->
      <article class="part">
        <div>
          <p class="eyebrow text-accent">{{ closeUps.tests.where }}</p>
          <h3 class="mt-2 text-lg font-semibold text-ink">{{ closeUps.tests.title }}</h3>
          <p class="mt-2 text-[15px] leading-relaxed">{{ closeUps.tests.body }}</p>
        </div>
        <ul class="surface-card grid grid-cols-2 gap-3 p-3 sm:grid-cols-4 sm:p-4">
          <li v-for="t in closeUps.tests.parts" :key="t.name" class="frame rounded-lg p-3">
            <p class="flex items-center gap-2 text-[15px] font-semibold text-ink">
              <UIcon :name="t.icon" class="size-4 shrink-0 text-accent" />
              {{ t.name }}
            </p>
            <p class="mt-2 flex items-baseline gap-1.5">
              <span class="text-3xl font-bold tracking-tight text-ink">{{ t.count }}</span>
              <span class="text-sm text-muted">{{ closeUps.tests.unit }}</span>
            </p>
            <ul class="mt-2 space-y-1.5">
              <li v-for="k in t.kinds" :key="k" class="flex items-start gap-1.5 text-[13.5px] leading-snug">
                <span class="kind-dot mt-[7px] size-1.5 shrink-0 rounded-full" aria-hidden="true" />
                {{ k }}
              </li>
            </ul>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
/* Each part: its words, then its picture, beside them only once the picture
   has room to stay legible. */
.part {
  display: grid;
  gap: 1.25rem;
  border-top: 1px solid var(--color-line);
  padding-top: 2rem;
}

@media (min-width: 1280px) {
  .part {
    grid-template-columns: minmax(0, 1fr) minmax(0, 2.1fr);
    gap: 2.5rem;
  }
}

.frame {
  border: 1px solid var(--color-line);
  background: color-mix(in oklab, var(--color-muted) 4%, var(--color-card));
}

/* The queue: changes waiting in it are background work, so dashed accent. */
.queue-box {
  border: 1px solid var(--color-line);
  background: var(--color-card);
}

.envelope {
  border: 1.5px dashed color-mix(in oklab, var(--color-accent) 75%, transparent);
  background: color-mix(in oklab, var(--color-accent) 10%, var(--color-card));
  color: var(--color-accent);
}

.worker-on {
  border: 1.5px solid var(--color-accent);
  background: color-mix(in oklab, var(--color-accent) 12%, var(--color-card));
  color: var(--color-ink);
}

.worker-off {
  border: 1.5px dashed color-mix(in oklab, var(--color-muted) 70%, transparent);
  color: var(--color-muted);
}

/* A pipeline: a line from dot to dot, solid while you wait, dashed in the
   background. Each step draws the piece of line down to the next one. */
.rail-item {
  position: relative;
  padding-left: 26px;
  padding-bottom: 10px;
}

.rail-item::before {
  content: '';
  position: absolute;
  left: 8px;
  top: 14px;
  bottom: -14px;
  border-left: 2px solid var(--color-accent);
}

.rail-background .rail-item::before {
  border-left-style: dashed;
}

.rail-last::before {
  display: none;
}

.rail-item::after {
  content: '';
  position: absolute;
  left: 4px;
  top: 9px;
  width: 10px;
  height: 10px;
  border-radius: 9999px;
  background: var(--color-card);
  border: 2px solid var(--color-accent);
}

.message-chip {
  background: color-mix(in oklab, var(--color-accent) 10%, var(--color-card));
}

.rail-wait .step-chip {
  border: 1px solid color-mix(in oklab, var(--color-accent) 50%, transparent);
  background: color-mix(in oklab, var(--color-accent) 8%, var(--color-card));
}

.rail-background .step-chip {
  border: 1px dashed color-mix(in oklab, var(--color-accent) 60%, transparent);
}

/* Start-up: each step hangs from a tread a stair higher than the last; on a
   phone, each steps in a little further instead. */
.stair {
  border-top: 2px solid var(--color-accent);
  padding-top: 0.75rem;
  margin-left: calc(var(--step) * 14px);
}

@media (min-width: 640px) {
  .stair {
    margin-left: 0;
    margin-top: calc((3 - var(--step)) * 30px);
  }
}

.service {
  border: 1px solid var(--color-line);
  background: var(--color-card);
}

.kind-dot {
  background: var(--color-accent);
}
</style>
