<script setup lang="ts">
withDefaults(
  defineProps<{
    href: string
    variant?: 'primary' | 'secondary'
  }>(),
  {
    variant: 'primary',
  },
)
</script>

<template>
  <a
    :href="href"
    class="group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition duration-200 ease-out"
    :class="
      variant === 'primary'
        ? 'bg-foreground text-canvas shadow-sm hover:-translate-y-0.5 hover:bg-foreground/90'
        : 'border border-line bg-surface text-foreground hover:-translate-y-0.5 hover:border-subtle/60 hover:bg-elevated'
    "
  >
    <slot />
    <svg
      aria-hidden="true"
      class="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="1.8"
    >
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  </a>
</template>
