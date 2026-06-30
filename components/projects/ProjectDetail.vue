<script setup lang="ts">
import type { ProjectData, ProjectDetailsMessages } from '~/types/portfolio'

const props = defineProps<{
  language: 'en' | 'th'
  labels: ProjectDetailsMessages
  project: ProjectData
}>()

const detailId = computed(() => props.project.detailHref.replace(/^#/, ''))
</script>

<template>
  <article
    :id="detailId"
    class="scroll-mt-28 rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8 lg:p-10"
  >
    <div class="grid gap-10 lg:grid-cols-2 lg:gap-0">
      <div class="lg:pr-10">
        <p class="text-sm font-medium leading-6 text-subtle">
          {{ project.type[language] }}
        </p>
        <h3
          class="mt-2 text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-3xl"
        >
          {{ project.title }}
        </h3>

        <div class="mt-8 space-y-7">
          <section>
            <h4 class="text-sm font-semibold leading-6 text-foreground">
              {{ labels.overviewTitle }}
            </h4>
            <p class="mt-2 text-pretty text-base leading-7 text-muted">
              {{ project.details.overview[language] }}
            </p>
          </section>

          <section>
            <h4 class="text-sm font-semibold leading-6 text-foreground">
              {{ labels.roleTitle }}
            </h4>
            <p class="mt-2 text-pretty text-base leading-7 text-muted">
              {{ project.details.role[language] }}
            </p>
          </section>

          <section>
            <h4 class="text-sm font-semibold leading-6 text-foreground">
              {{ labels.techStackTitle }}
            </h4>
            <ul class="mt-3 flex flex-wrap gap-2.5" role="list">
              <li
                v-for="technology in project.techStack"
                :key="technology"
                class="cursor-default rounded-lg border border-line bg-elevated/70 px-3 py-1.5 text-sm font-medium leading-6 text-muted"
              >
                {{ technology }}
              </li>
            </ul>
          </section>
        </div>
      </div>

      <div class="border-t border-line pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <div class="space-y-7">
          <section>
            <h4 class="text-sm font-semibold leading-6 text-foreground">
              {{ labels.keyFeaturesTitle }}
            </h4>
            <ul class="mt-3 list-disc space-y-2 pl-5 marker:text-accent">
              <li
                v-for="feature in project.details.keyFeatures"
                :key="feature.en"
                class="text-base leading-7 text-muted"
              >
                {{ feature[language] }}
              </li>
            </ul>
          </section>

          <section>
            <h4 class="text-sm font-semibold leading-6 text-foreground">
              {{ labels.challengesTitle }}
            </h4>
            <p class="mt-2 text-pretty text-base leading-7 text-muted">
              {{ project.details.challenges[language] }}
            </p>
          </section>

          <section>
            <h4 class="text-sm font-semibold leading-6 text-foreground">
              {{ labels.learningTitle }}
            </h4>
            <p class="mt-2 text-pretty text-base leading-7 text-muted">
              {{ project.details.learning[language] }}
            </p>
          </section>

          <section>
            <h4 class="text-sm font-semibold leading-6 text-foreground">
              {{ labels.linksTitle }}
            </h4>
            <div class="mt-3 flex flex-wrap gap-3">
              <a
                v-if="project.details.links.github"
                :href="project.details.links.github"
                target="_blank"
                rel="noreferrer"
                class="inline-flex min-h-10 items-center rounded-lg border border-line px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-subtle/60 hover:bg-elevated"
              >
                {{ labels.githubLabel }}
              </a>
              <span
                v-else
                aria-disabled="true"
                class="inline-flex min-h-10 cursor-not-allowed items-center rounded-lg border border-line bg-elevated/50 px-4 py-2 text-sm font-medium text-subtle"
              >
                {{ labels.githubLabel }} · {{ labels.comingSoonLabel }}
              </span>

              <a
                v-if="project.details.links.liveDemo"
                :href="project.details.links.liveDemo"
                target="_blank"
                rel="noreferrer"
                class="inline-flex min-h-10 items-center rounded-lg border border-line px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-subtle/60 hover:bg-elevated"
              >
                {{ labels.liveDemoLabel }}
              </a>
              <span
                v-else
                aria-disabled="true"
                class="inline-flex min-h-10 cursor-not-allowed items-center rounded-lg border border-line bg-elevated/50 px-4 py-2 text-sm font-medium text-subtle"
              >
                {{ labels.liveDemoLabel }} · {{ labels.comingSoonLabel }}
              </span>
            </div>
          </section>
        </div>
      </div>
    </div>
  </article>
</template>
