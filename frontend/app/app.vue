<script setup>
const base = useRuntimeConfig().app.baseURL
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'author', content: 'Travis Nickels' },
    { name: 'robots', content: 'index, follow' },
    { name: 'theme-color', content: '#faf9f7', media: '(prefers-color-scheme: light)' },
    { name: 'theme-color', content: '#0c0a09', media: '(prefers-color-scheme: dark)' },
  ],
  link: [
    // .ico first for legacy contexts, SVG for anything modern, which is the
    // one that stays crisp on HiDPI tabs and in the bookmarks bar.
    { rel: 'icon', type: 'image/x-icon', href: `${base}favicon.ico`, sizes: '32x32' },
    { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` },
    { rel: 'apple-touch-icon', href: `${base}apple-touch-icon.png` },
  ],
  htmlAttrs: {
    lang: 'en',
  },
})

const title = 'Travis Nickels - Applied AI & Technology Leader'
const description =
  'Applied AI and technology leader. Agentic AI with evals and guardrails, on twenty years of hospital IT delivery, distributed systems and end-to-end products.'

const site = 'https://travisnickels.github.io/portfolio'

// Social platforms cache preview images by URL, so replacing the card means
// a new filename rather than overwriting the old one.
const ogImage = `${site}/og-applied-ai-2026.png`
const ogImageAlt = 'Travis Nickels, applied AI and technology leader. I build applied AI that holds up in real work.'

useSeoMeta({
  title,
  description,
  ogType: 'profile',
  ogUrl: `${site}/`,
  ogSiteName: 'Travis Nickels',
  ogTitle: title,
  ogDescription: description,
  ogImage,
  ogImageType: 'image/png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt,

  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: ogImage,
  twitterImageAlt: ogImageAlt,
})
</script>

<template>
  <UApp class="bg-surface text-text">
    <div class="min-h-screen flex flex-col">
      <HeaderBar />

      <!-- Expands to anchor footer to bottom of page -->
      <main class="flex-1 flex">
        <UContainer class="w-full py-14 sm:py-20">
          <NuxtPage />
        </UContainer>
      </main>

      <!-- <USeparator icon="i-simple-icons-nuxtdotjs" /> -->
      <FooterBar />
    </div>
  </UApp>
</template>
