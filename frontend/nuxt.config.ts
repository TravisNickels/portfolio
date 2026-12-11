// https://nuxt.com/docs/api/configuration/nuxt-config

// GitHub Pages serves the site under the repo's name (case sensitive).
const baseURL = process.env.NODE_ENV === 'production' ? '/portfolio/' : '/'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/ui'],

  devtools: {
    enabled: true,
  },

  app: {
    baseURL,
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/': { prerender: true },
    // The Open source page was called Impact; old links still land on it.
    // A redirect's target isn't given the base, so it's added here.
    '/impact': { redirect: `${baseURL}open-source` },
  },

  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      // Prettier owns formatting. These stylistic rules contradicted
      // .prettierrc.json (commaDangle 'never' against trailingComma 'es5'),
      // so no file could satisfy both and lint could never pass.
      stylistic: false,
    },
  },
})
