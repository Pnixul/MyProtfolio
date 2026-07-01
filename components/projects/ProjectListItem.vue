<script setup lang="ts">
import type {
  ProjectData,
  ProjectsMessages,
  ProjectStatus,
} from '~/types/portfolio'

const props = defineProps<{
  language: 'en' | 'th'
  labels: ProjectsMessages
  project: ProjectData
  reversed?: boolean
}>()

const description = computed(() => props.project.description[props.language])
const technologies = computed(() =>
  props.project.id === 'gemini-tts'
    ? props.project.techStack.filter(technology => technology !== 'Gemini API')
    : props.project.techStack,
)

const statusClass: Record<ProjectStatus, string> = {
  completed: 'border-line bg-elevated text-foreground',
  inProgress: 'border-accent/30 bg-accent/5 text-accent',
  planned: 'border-line bg-elevated/60 text-muted',
}
</script>

<template>
  <article
    class="grid items-center gap-8 rounded-2xl border border-line bg-surface p-4 shadow-soft sm:p-6 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] md:gap-14 lg:gap-16 lg:p-8"
    :class="
      reversed
        ? 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]'
        : ''
    "
  >
    <div :class="reversed ? 'lg:order-2' : ''">
      <div
        v-if="project.id === 'gemini-tts'"
        class="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-elevated"
      >
        <img
          src="/projects/gemini-tts-1.png"
          :alt="language === 'en' ? 'Gemini TTS main interface' : 'หน้าหลักของ Gemini TTS'"
          class="size-full object-contain"
        >
      </div>
      <ProjectPreview v-else :variant="project.preview" />
    </div>

    <div :class="reversed ? 'lg:order-1' : ''">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="text-xs font-semibold tracking-[0.12em] text-accent">
          {{
            project.id === 'gemini-tts'
              ? 'BOTNOI INTERNSHIP'
              : `${labels.projectLabel} ${project.number}`
          }}
        </p>
        <span
          class="rounded-full border px-3 py-1 text-xs font-semibold"
          :class="statusClass[project.status]"
        >
          {{ labels.status[project.status] }}
        </span>
      </div>

      <p class="mt-5 text-sm font-medium leading-6 text-subtle">
        {{ project.type[language] }}
      </p>
      <h3
        class="mt-2 text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-3xl"
      >
        {{ project.title }}
      </h3>
      <p class="mt-4 max-w-2xl text-pretty text-base leading-7 text-muted">
        {{ description }}
      </p>

      <ul class="mt-6 flex flex-wrap gap-2.5" role="list">
        <li
          v-for="technology in technologies"
          :key="technology"
          class="cursor-default rounded-lg border border-line bg-elevated/70 px-3 py-1.5 text-sm font-medium leading-6 text-muted"
        >
          {{ technology }}
        </li>
      </ul>

      <div class="mt-7">
        <BaseButton :href="project.detailHref">
          {{
            project.id === 'gemini-tts'
              ? (language === 'en' ? 'View Case Study' : 'ดูกรณีศึกษา')
              : labels.projectDetailsLabel
          }}
        </BaseButton>
      </div>
    </div>
  </article>
</template>
