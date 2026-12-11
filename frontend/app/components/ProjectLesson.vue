<script setup lang="ts">
// The panel that closes a project told as a picture: its one lesson or
// outcome, the stack, and a link to the code where it's public.
defineProps<{
  text: string
  stack: string[]
  link?: { label: string; href: string }
}>()
</script>

<template>
  <section class="rounded-2xl bg-elevated p-7 sm:p-10 lg:p-14">
    <p class="max-w-[48ch] text-xl leading-snug font-medium text-ink sm:text-2xl">{{ text }}</p>
    <ul class="mt-6 flex flex-wrap gap-1.5">
      <li v-for="s in stack" :key="s">
        <TechTag>{{ s }}</TechTag>
      </li>
    </ul>
    <a
      v-if="link"
      :href="link.href"
      target="_blank"
      rel="noopener"
      class="mt-6 inline-flex items-center gap-2 font-medium text-accent underline decoration-line underline-offset-4 hover:decoration-accent"
    >
      <UIcon name="i-simple-icons-github" class="size-[18px]" />
      {{ link.label }}
    </a>
  </section>
</template>
