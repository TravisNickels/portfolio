<script setup lang="ts">
const baseUrl = useRuntimeConfig().app.baseURL
const pdfPath = baseUrl + 'resume/TravisNickels_Resume_2026.pdf'

const skills = [
  {
    group: 'Generative AI',
    items: [
      'Claude Code',
      'ChatGPT',
      'GitHub Copilot',
      'Claude in Microsoft Office',
      'Agentic workflows',
      'Prompt & context design',
      'Subagents',
      'LLM evals',
      'Responsible AI',
      'Human-in-the-loop guardrails',
    ],
  },
  {
    group: 'Process & Finance',
    items: [
      'Workflow mapping',
      'Requirements',
      'AI opportunity assessment',
      'Finance reporting',
      'Billing automation',
      'Reconciliation',
      'RPA',
      'Build vs. buy',
      'Cost modeling',
      'Executive reporting',
    ],
  },
  {
    group: 'Testing & Quality',
    items: ['Playwright', 'BDD (Given / When / Then)', 'Vitest', 'Testing Library', 'Mock Service Worker', 'Fault injection', 'CI/CD'],
  },
  { group: 'ML & Computer Vision', items: ['Python', 'YOLOv8', 'TensorFlow Lite', 'On-device inference', 'Training pipelines'] },
  {
    group: 'Software Engineering',
    items: ['C#, .NET Core', 'TypeScript', 'Vue 3 / Nuxt', 'System design', 'Distributed systems', 'NServiceBus', 'RabbitMQ', 'GraphQL'],
  },
  { group: 'Data & Cloud', items: ['PostgreSQL / SQL', 'Supabase', 'Cloudflare Workers', 'Azure Functions', 'Azure Service Bus', 'Observability'] },
]

const principles = [
  {
    title: 'Map the work before automating it',
    body: 'Before deciding what AI should do, I map how the work actually happens, exceptions included. At the hospitals, mapping how projects, procurement and downtime moved across six facilities is what let one system replace the paper, email and spreadsheets.',
  },
  {
    title: 'Rules in code, judgment in AI',
    body: 'If a rule can be checked mechanically, plain code enforces it every time. AI goes where judgment is needed, the agent itself gets tests that fail when a prompt change breaks it, and a person stays accountable for what ships.',
  },
  {
    title: 'Spend when the need is real',
    body: "Every technical choice has a line item. I work out what it will cost as use grows, and I don't pay for a service until there's a real use for it. When there is, I buy it.",
  },
  {
    title: 'Build or buy, weighed each time',
    body: "Standard pieces like sign-in are usually worth buying, so engineering time goes to what competitors can't copy. Usually, not always: when a bought service costs more in money and hassle than building it, I build it. AI has made that happen more often than it used to.",
  },
  {
    title: 'Ship the piece that stands alone first',
    body: 'On a recent product, the app customers use worked on its own, without the features that depended on research. Building it first took the risk out of everything after it.',
  },
  {
    title: 'The hardest problems are at the seams',
    body: 'Most technology organizations fail translating between the people doing the work, technical teams and leadership, not writing code. At the hospitals that translation was my job, between clinical staff, technical teams and the executive team.',
  },
]
</script>

<template>
  <div class="space-y-20 sm:space-y-28">
    <!-- Hero -->
    <section class="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div class="lg:col-span-7">
        <p class="eyebrow text-accent">Applied AI &amp; workflow consultant</p>

        <h1 class="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">Travis Nickels</h1>

        <p class="mt-4 max-w-xl text-xl leading-snug text-muted sm:text-2xl">I build applied AI that holds up in real work.</p>

        <p class="mt-7 max-w-2xl text-[17px] leading-relaxed">
          My own software practice runs on an agentic AI system I designed: workflows the model follows, evaluations that test the agent itself,
          guardrails in plain code, and a person approving everything that ships. Before that, I spent seventeen years with a six-hospital system
          under HIPAA and Sarbanes-Oxley. I automated its finance and billing work, mapped how the work really happened and built the tools its
          executives ran on. Then I spent four years engineering distributed systems. Regulated healthcare taught me that what a system tells people
          has to be something the organization can defend. AI raises that bar.
        </p>

        <div class="mt-9 flex flex-wrap gap-3">
          <UButton to="/projects" color="primary" size="lg" trailing-icon="i-lucide-arrow-right">View projects</UButton>
          <UButton :to="pdfPath" download external color="neutral" variant="outline" size="lg" icon="i-lucide-download">Download resume</UButton>
        </div>
      </div>

      <div class="flex justify-center lg:col-span-5 lg:justify-end">
        <div class="relative">
          <!-- Same two-layer recipe as the OG card: a wide soft wash, plus a
               tight halo hugging the portrait. Solid discs under heavy blur. -->
          <div class="pointer-events-none absolute -inset-16 rounded-full bg-glow/10 blur-[90px] sm:-inset-32 lg:-inset-44" aria-hidden="true" />
          <div class="pointer-events-none absolute -inset-5 rounded-full bg-glow/15 blur-2xl sm:-inset-6 lg:-inset-7" aria-hidden="true" />
          <div class="relative aspect-square w-52 overflow-hidden rounded-full bg-elevated shadow-xl ring-1 ring-line sm:w-64 lg:w-72">
            <img src="assets/portrait.webp" alt="Travis Nickels" class="size-full object-cover" />
          </div>
        </div>
      </div>
    </section>

    <!-- Currently -->
    <section class="relative overflow-hidden surface-card p-7 sm:p-9">
      <span class="absolute inset-y-0 left-0 w-1 bg-accent" aria-hidden="true" />
      <div class="grid gap-4 pl-3 sm:grid-cols-[7rem_1fr] sm:gap-8 sm:pl-4">
        <p class="eyebrow pt-1.5 text-accent">Currently</p>
        <p class="max-w-3xl text-lg leading-relaxed">
          Running my software practice on the agentic AI system I built, and still the engineer behind an early-stage computer vision product, under
          NDA. Looking for applied AI roles: finding where AI genuinely improves a team's work, building it so people can trust it, and testing it like
          any other system.
        </p>
      </div>
    </section>

    <!-- Capabilities -->
    <section class="space-y-10">
      <SectionHeading eyebrow="Capabilities" title="What I work with" description="Grouped by what I can own, not by what is on a keyword list." />

      <div class="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="s in skills" :key="s.group">
          <p class="eyebrow mb-3.5 text-muted">{{ s.group }}</p>
          <ul class="flex flex-wrap gap-1.5">
            <li v-for="item in s.items" :key="item">
              <TechTag>{{ item }}</TechTag>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- How I work -->
    <section class="space-y-10">
      <SectionHeading eyebrow="Operating principles" title="How I work" />

      <div class="grid gap-6 lg:grid-cols-2">
        <div v-for="p in principles" :key="p.title" class="surface-card h-full p-6 sm:p-7">
          <h3 class="text-lg font-semibold tracking-tight">{{ p.title }}</h3>
          <p class="mt-3 leading-relaxed text-text">{{ p.body }}</p>
        </div>
      </div>
    </section>

    <ResumeDownloadCard />
  </div>
</template>
