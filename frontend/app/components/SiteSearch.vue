<script setup lang="ts">
import type { CommandPaletteGroup, CommandPaletteItem } from '@nuxt/ui'

// Search the whole site for a term. The index is built from the pages
// themselves the first time search opens (see utils/siteSearch.ts), and a
// result opens its page at the match, highlighted (plugins/find-on-page).
const open = ref(false)
const term = ref('')
const index = shallowRef<SearchSection[] | null>(null)
const loading = ref(false)
const failed = ref(false)
const baseURL = useRuntimeConfig().app.baseURL

async function load() {
  if (index.value || loading.value) return
  loading.value = true
  failed.value = false
  try {
    const built = await buildSiteIndex(baseURL)
    // No page read (offline, say) must not pass for "nothing mentions it".
    if (!built.length) throw new Error('No pages could be read')
    index.value = built
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

watch(open, (isOpen) => {
  if (isOpen) load()
})

// Where focus goes when search closes. After a result, it stays with the page
// that result opened; otherwise it goes back to the search button, even when
// search was opened with the keyboard shortcut and nothing had focus before.
let chose = false
function onCloseAutoFocus(e: Event) {
  e.preventDefault()
  if (!chose) document.querySelector<HTMLElement>('[data-site-search-trigger]')?.focus()
  chose = false
}

defineShortcuts({
  meta_k: () => (open.value = !open.value),
  '/': () => (open.value = true),
})

const query = computed(() => term.value.trim())
const results = computed(() => (index.value ? searchSite(index.value, query.value) : []))
const mentions = computed(() => results.value.reduce((n, p) => n + p.mentions, 0))

const groups = computed<CommandPaletteGroup[]>(() =>
  results.value.map((page) => ({
    id: page.path,
    label: page.title,
    ignoreFilter: true,
    items: page.hits.map((hit): CommandPaletteItem => {
      const to = { path: page.path, query: { find: query.value, in: hit.heading } }
      return {
        label: hit.top ? 'Top of the page' : hit.heading,
        // The plain text is what screen readers get; the slot below marks the matches.
        description: hit.parts.map((p) => p.text).join(''),
        parts: hit.parts,
        to,
        onSelect: (e: Event) => {
          chose = true
          open.value = false
          // A click follows the link itself; Enter on a highlighted result doesn't.
          if ((e as CustomEvent<{ originalEvent?: Event }>).detail?.originalEvent instanceof KeyboardEvent) navigateTo(to)
        },
      }
    }),
  }))
)
</script>

<template>
  <UTooltip text="Search the site" :kbds="['meta', 'K']">
    <UButton data-site-search-trigger icon="i-lucide-search" color="neutral" variant="ghost" aria-label="Search the site" @click="open = true" />
  </UTooltip>

  <UModal
    v-model:open="open"
    title="Search the site"
    description="Find every page that mentions a term."
    :ui="{ content: 'sm:max-w-2xl' }"
    :content="{ onCloseAutoFocus }"
  >
    <template #content>
      <UCommandPalette
        v-model:search-term="term"
        :groups="groups"
        :loading="loading"
        placeholder="Search for a term, like RPA, HIPAA or Playwright"
        close
        class="max-h-[min(72vh,600px)]"
        :ui="{ itemDescription: 'whitespace-normal line-clamp-none text-muted', label: 'text-ink' }"
        @update:open="open = $event"
      >
        <template #item-description="{ item }">
          <span class="text-[13px] leading-snug">
            <template v-for="(part, i) in item.parts as SnippetPart[]" :key="i">
              <mark v-if="part.hit" class="rounded-sm bg-accent/20 px-0.5 text-ink">{{ part.text }}</mark>
              <template v-else>{{ part.text }}</template>
            </template>
          </span>
        </template>

        <template #empty>
          <div class="px-6 py-10 text-center text-sm leading-relaxed text-muted">
            <p v-if="loading">Reading the site…</p>
            <p v-else-if="failed">
              Search couldn't read the site just now.
              <button type="button" class="font-medium text-accent underline-offset-2 hover:underline" @click="load">Try again</button>
            </p>
            <p v-else-if="query.length < 2">Type a term, a skill or a tool to see every page that mentions it.</p>
            <p v-else>
              Nothing on this site mentions <span class="font-medium text-ink">“{{ query }}”</span>.
            </p>
          </div>
        </template>

        <template v-if="results.length" #footer>
          <p class="px-1 text-xs text-muted">
            {{ mentions }} {{ mentions === 1 ? 'mention' : 'mentions' }} on {{ results.length }} {{ results.length === 1 ? 'page' : 'pages' }}
          </p>
        </template>
      </UCommandPalette>
    </template>
  </UModal>
</template>
