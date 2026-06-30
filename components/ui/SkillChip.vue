<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string
    highlighted?: boolean
  }>(),
  {
    highlighted: false,
  },
)
</script>

<template>
  <li
    class="cursor-default rounded-lg border text-sm leading-6 transition-colors duration-200"
    :class="
      highlighted
        ? 'border-accent/25 bg-accent/5 px-3.5 py-2 font-semibold text-foreground hover:border-accent/40 hover:bg-accent/10'
        : 'border-line bg-elevated/70 px-3 py-1.5 font-medium text-muted hover:border-subtle/60 hover:bg-elevated'
    "
  >
    {{ label }}
  </li>
</template>
