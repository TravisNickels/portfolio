<script setup lang="ts">
// A project whose point is where the work runs, told as one picture: a phone
// with the steps that happen on it inside, and the optional cloud outside,
// beside the title and figures. Used by a project whose content has a
// `deviceStory`; the others keep their own layout.
interface DeviceStory {
  kind: string
  hook: string
  stats: { value: string; label: string }[]
  device: string
  cloud: { name: string; note: string; link: string }
  /** `at` says where a step runs: inside the phone, or out in the cloud. */
  steps: { name: string; icon: string; text: string; at: 'device' | 'cloud' }[]
  choicesTitle: string
  choices: { icon: string; title: string; text: string }[]
  outcome: string
}

const props = defineProps<{ title: string; story: DeviceStory; stack: string[] }>()

const onDevice = computed(() => props.story.steps.filter((s) => s.at === 'device'))
const inCloud = computed(() => props.story.steps.filter((s) => s.at === 'cloud'))
</script>

<template>
  <div class="space-y-14">
    <section class="grid items-center gap-10 xl:grid-cols-[0.85fr_1.15fr]">
      <div>
        <NuxtLink to="/projects" class="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent">
          <span aria-hidden="true">&larr;</span>
          All projects
        </NuxtLink>
        <h1 class="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{{ title }}</h1>
        <p class="mt-3 text-muted">{{ story.kind }}</p>
        <p class="mt-5 max-w-[46ch] text-lg leading-relaxed sm:text-xl">{{ story.hook }}</p>

        <dl class="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4 xl:grid-cols-2">
          <div v-for="s in story.stats" :key="s.label" class="flex flex-col-reverse justify-end">
            <dt class="mt-1.5 text-[15px] leading-snug">{{ s.label }}</dt>
            <dd class="text-3xl font-bold tracking-tight whitespace-nowrap text-ink sm:text-4xl">{{ s.value }}</dd>
          </div>
        </dl>
      </div>

      <!-- Where it runs: the phone, a dashed link, then the optional cloud; beside the title only on wide screens, where the cloud has room. -->
      <div class="grid w-full justify-items-center gap-3.5 md:max-w-[680px] md:grid-cols-[260px_56px_minmax(0,1fr)] md:items-center xl:max-w-none">
        <div class="device relative w-full max-w-[280px] rounded-[42px] bg-card px-3.5 pt-[34px] pb-[22px] md:max-w-none">
          <h2 class="mb-2.5 text-center font-mono text-[11px] tracking-[0.16em] text-accent uppercase">{{ story.device }}</h2>
          <ol class="grid gap-1">
            <li v-for="(st, i) in onDevice" :key="st.name">
              <span v-if="i" class="mb-1 grid h-4 place-items-center text-muted" aria-hidden="true">
                <UIcon name="i-lucide-arrow-down" class="size-4" />
              </span>
              <div class="on-device grid grid-cols-[36px_minmax(0,1fr)] items-center gap-2.5 rounded-xl px-3 py-2.5">
                <span class="device-icon grid size-9 place-items-center rounded-full">
                  <UIcon :name="st.icon" class="size-[18px]" />
                </span>
                <span>
                  <span class="block text-[15px] font-semibold text-ink">{{ st.name }}</span>
                  <span class="block text-[13px] leading-snug">{{ st.text }}</span>
                </span>
              </div>
            </li>
          </ol>
        </div>

        <div class="flex flex-col items-center gap-1.5 text-center text-[13px] text-muted">
          <span class="link-dash h-[34px] w-0 border-l-2 md:h-0 md:w-full md:border-t-2 md:border-l-0" aria-hidden="true" />
          {{ story.cloud.link }}
          <span class="link-dash h-[34px] w-0 border-l-2 md:hidden" aria-hidden="true" />
        </div>

        <div class="in-cloud grid w-full max-w-[280px] gap-2.5 rounded-2xl bg-card p-3.5 md:max-w-none">
          <h2 class="flex items-center gap-2 font-semibold text-ink">
            <UIcon name="i-lucide-cloud" class="size-5 text-muted" />
            {{ story.cloud.name }}
            <span class="text-sm font-normal text-muted">&middot; {{ story.cloud.note }}</span>
          </h2>
          <dl class="grid gap-2.5">
            <div v-for="st in inCloud" :key="st.name">
              <dt class="text-[15px] font-semibold text-ink">{{ st.name }}</dt>
              <dd class="text-[13.5px] leading-snug">{{ st.text }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section>
      <h2 class="flex items-center gap-3 text-xl font-semibold tracking-tight">
        <span class="h-px w-6 bg-accent" aria-hidden="true" />
        {{ story.choicesTitle }}
      </h2>
      <ul class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="c in story.choices" :key="c.title" class="surface-card grid grid-cols-[40px_minmax(0,1fr)] gap-3 p-4">
          <span class="choice-icon grid size-10 place-items-center rounded-full">
            <UIcon :name="c.icon" class="size-5" />
          </span>
          <span>
            <span class="block leading-snug font-semibold text-ink">{{ c.title }}</span>
            <span class="mt-1 block text-[15px] leading-snug">{{ c.text }}</span>
          </span>
        </li>
      </ul>
    </section>

    <ProjectLesson :text="story.outcome" :stack="stack" />
  </div>
</template>

<style scoped>
/* The phone's frame is the ink colour in light mode and a step lighter in
   dark mode, so it reads as a device against either page. */
.device {
  border: 10px solid #1c1917;
  box-shadow: 0 24px 50px -24px rgb(28 25 23 / 0.45);
}

.dark .device {
  border-color: #44403c;
}

/* The notch. */
.device::before {
  content: '';
  position: absolute;
  top: 10px;
  left: 50%;
  width: 70px;
  height: 8px;
  border-radius: 8px;
  background: #1c1917;
  transform: translateX(-50%);
}

.dark .device::before {
  background: #44403c;
}

/* The accent means "on the phone"; dashed grey means "optional, in the cloud". */
.on-device {
  background: color-mix(in oklab, var(--color-accent) 12%, var(--color-card));
  border: 1px solid color-mix(in oklab, var(--color-accent) 40%, transparent);
}

.device-icon {
  background: var(--color-accent);
  color: var(--color-card);
}

.in-cloud {
  border: 1px dashed color-mix(in oklab, var(--color-muted) 60%, transparent);
}

.link-dash {
  border-style: dashed;
  border-color: color-mix(in oklab, var(--color-muted) 60%, transparent);
}

.choice-icon {
  background: color-mix(in oklab, var(--color-accent) 12%, var(--color-card));
  color: var(--color-accent);
}
</style>
