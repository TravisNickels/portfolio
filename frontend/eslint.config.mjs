// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    rules: {
      // Prettier self-closes void elements inside Vue templates, so the default
      // setting here would fight the formatter the same way the stylistic rules
      // did. Accept either form and let Prettier decide.
      'vue/html-self-closing': ['warn', { html: { void: 'any', normal: 'always', component: 'always' } }],
    },
  }
)
