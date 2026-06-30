<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    featured?: boolean
  }>(),
  {
    featured: false,
  },
)
</script>

<template>
  <article
    class="rounded-2xl border bg-surface p-6 shadow-soft sm:p-8"
    :class="featured ? 'border-accent/30' : 'border-line'"
  >
    <h3
      class="text-lg font-semibold leading-7 tracking-[-0.02em]"
      :class="featured ? 'text-accent' : 'text-foreground'"
    >
      {{ title }}
    </h3>
    <div class="mt-6">
      <slot />
    </div>
  </article>
</template>
