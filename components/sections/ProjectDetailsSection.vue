<script setup lang="ts">
import type { ProjectData, ProjectDetailsMessages } from '~/types/portfolio'

defineProps<{
  language: 'en' | 'th'
  labels: ProjectDetailsMessages
  projects: readonly ProjectData[]
}>()
</script>

<template>
  <section
    id="project-details"
    class="px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    aria-labelledby="project-details-title"
  >
    <div class="mx-auto w-full max-w-6xl">
      <header class="mx-auto max-w-2xl text-center">
        <h2
          id="project-details-title"
          class="text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-4xl"
        >
          {{ labels.title }}
        </h2>
        <p class="mt-3 text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8">
          {{ labels.subtitle }}
        </p>
      </header>

      <div class="mt-12 space-y-8">
        <ProjectDetail
          v-for="(project, index) in projects"
          :key="project.id"
          :project="project"
          :language="language"
          :labels="labels"
          class="animate-fade-up"
          :style="{ animationDelay: `${index * 70}ms` }"
        />
      </div>
    </div>
  </section>
</template>
