<script setup lang="ts">
import type { ProjectPreviewVariant } from '~/types/portfolio'

defineProps<{
  variant: ProjectPreviewVariant
}>()
</script>

<template>
  <div
    aria-hidden="true"
    class="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-elevated"
  >
    <div v-if="variant === 'audio'" class="w-3/4">
      <div class="flex h-24 items-center justify-center gap-1.5">
        <span
          v-for="height in [28, 48, 72, 44, 84, 58, 36, 66, 42, 24]"
          :key="height"
          class="w-1.5 rounded-full bg-accent/50"
          :style="{ height: `${height}%` }"
        />
      </div>
      <div class="mx-auto mt-5 h-1.5 w-2/3 rounded-full bg-line">
        <div class="h-full w-2/5 rounded-full bg-accent/60" />
      </div>
    </div>

    <div
      v-else-if="variant === 'portfolio'"
      class="w-4/5 overflow-hidden rounded-lg border border-line bg-surface shadow-sm"
    >
      <div class="flex h-8 items-center gap-1.5 border-b border-line px-3">
        <span class="size-1.5 rounded-full bg-subtle/50" />
        <span class="size-1.5 rounded-full bg-subtle/50" />
        <span class="size-1.5 rounded-full bg-subtle/50" />
      </div>
      <div class="grid grid-cols-[1.2fr_.8fr] gap-4 p-5">
        <div class="space-y-3">
          <div class="h-2 w-1/3 rounded-full bg-accent/50" />
          <div class="h-3 w-full rounded-full bg-foreground/20" />
          <div class="h-3 w-4/5 rounded-full bg-foreground/15" />
          <div class="h-7 w-20 rounded-md bg-foreground/80" />
        </div>
        <div class="aspect-square rounded-lg border border-line bg-elevated" />
      </div>
    </div>

    <div v-else class="flex flex-col items-center">
      <div
        class="flex size-20 items-center justify-center rounded-full border border-line bg-surface text-2xl font-semibold text-accent shadow-sm"
      >
        +
      </div>
      <div class="mt-5 flex gap-1.5">
        <span class="size-1.5 rounded-full bg-subtle/50" />
        <span class="size-1.5 rounded-full bg-subtle/50" />
        <span class="size-1.5 rounded-full bg-subtle/50" />
      </div>
    </div>
  </div>
</template>
