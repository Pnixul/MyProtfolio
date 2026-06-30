<script setup lang="ts">
import type { SkillsData, SkillsMessages } from '~/types/portfolio'

defineProps<{
  content: SkillsData
  labels: SkillsMessages
}>()
</script>

<template>
  <section
    id="skills"
    class="px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    aria-labelledby="skills-title"
  >
    <div class="mx-auto w-full max-w-6xl">
      <header class="mx-auto max-w-2xl text-center">
        <h2
          id="skills-title"
          class="text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-4xl"
        >
          {{ labels.title }}
        </h2>
        <p class="mt-3 text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8">
          {{ labels.subtitle }}
        </p>
      </header>

      <div
        class="mt-12 animate-fade-up rounded-2xl border border-accent/30 bg-surface p-6 shadow-soft sm:p-8"
      >
        <h3 class="text-lg font-semibold leading-7 tracking-[-0.02em] text-accent">
          {{ labels.currentStackTitle }}
        </h3>
        <ul class="mt-6 flex flex-wrap gap-3" role="list">
          <SkillChip
            v-for="skill in content.currentStack"
            :key="skill"
            :label="skill"
            highlighted
          />
        </ul>
      </div>

      <div class="mt-6 grid gap-6 md:grid-cols-2">
        <SkillCategoryCard
          v-for="(category, index) in content.categories"
          :key="category.id"
          :title="labels.categories[category.id]"
          :skills="category.skills"
          class="animate-fade-up"
          :style="{ animationDelay: `${70 + index * 50}ms` }"
        />
      </div>
    </div>
  </section>
</template>
