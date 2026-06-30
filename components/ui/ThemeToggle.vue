<script setup lang="ts">
defineProps<{
  label: string
}>()

const colorMode = useColorMode()

const toggleTheme = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <button
    type="button"
    class="inline-flex size-9 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors duration-200 hover:bg-elevated hover:text-foreground"
    :aria-label="label"
    :title="label"
    @click="toggleTheme"
  >
    <svg
      aria-hidden="true"
      class="size-[18px] dark:hidden"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="1.8"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M12 3v1.5m0 15V21m9-9h-1.5M4.5 12H3m15.36-6.36-1.06 1.06M6.7 17.3l-1.06 1.06m12.72 0-1.06-1.06M6.7 6.7 5.64 5.64M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z"
      />
    </svg>
    <svg
      aria-hidden="true"
      class="hidden size-[18px] dark:block"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      stroke-width="1.8"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M21 14.4A8.1 8.1 0 0 1 9.6 3 8.1 8.1 0 1 0 21 14.4Z"
      />
    </svg>
  </button>
</template>
