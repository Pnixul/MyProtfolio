<script setup lang="ts">
defineProps<{
  title: string
  skills: readonly string[]
}>()
</script>

<template>
  <article class="rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8">
    <h3 class="text-lg font-semibold leading-7 tracking-[-0.02em] text-foreground">
      {{ title }}
    </h3>
    <ul class="mt-6 flex flex-wrap gap-2.5" role="list">
      <SkillChip
        v-for="skill in skills"
        :key="skill"
        :label="skill"
      />
    </ul>
  </article>
</template>
