<script setup lang="ts">
import type { ProjectData, ProjectDetailsMessages } from '~/types/portfolio'

const props = defineProps<{
  language: 'en' | 'th'
  labels: ProjectDetailsMessages
  project: ProjectData
}>()

const detailId = computed(() => props.project.detailHref.replace(/^#/, ''))

const geminiTtsImages = [
  {
    src: '/projects/gemini-tts-1.png',
    title: 'Main Interface',
    description: 'Overview of the Gemini TTS workspace.',
  },
  {
    src: '/projects/gemini-tts-2.png',
    title: 'Editor Workspace',
    description: 'Text editing area with generation controls and draft management.',
  },
  {
    src: '/projects/gemini-tts-3.png',
    title: 'Voice Settings',
    description: 'Configuration panel for AI model, language, voice and generation settings.',
  },
] as const

const activeGeminiImageIndex = ref(0)
const activeGeminiImage = computed(() => geminiTtsImages[activeGeminiImageIndex.value]!)
</script>

<template>
  <article
    :id="detailId"
    class="scroll-mt-28 rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8 lg:p-10"
  >
    <div class="grid gap-10 lg:grid-cols-2 lg:gap-0">
      <div class="lg:pr-10">
        <p class="text-sm font-medium leading-6 text-subtle">
          {{
            project.id === 'gemini-tts'
              ? (language === 'en' ? 'Internship Project at BOTNOI' : 'โปรเจกต์ฝึกงานที่ BOTNOI')
              : project.type[language]
          }}
        </p>
        <h3
          class="mt-2 text-balance text-2xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-3xl"
        >
          {{ project.title }}
        </h3>

        <figure
          v-if="project.id === 'gemini-tts'"
          class="mt-7 rounded-2xl border border-line/60 bg-elevated/50 p-3 shadow-[0_18px_42px_-30px_rgb(var(--color-foreground)/0.24)] sm:p-4"
        >
          <div class="overflow-hidden rounded-xl border border-line/60 bg-surface shadow-[0_12px_28px_-22px_rgb(var(--color-foreground)/0.3)]">
            <Transition name="gallery-fade" mode="out-in">
              <img
                :key="activeGeminiImage.src"
                :src="activeGeminiImage.src"
                :alt="`${activeGeminiImage.title}. ${activeGeminiImage.description}`"
                class="aspect-[2/1] w-full object-cover"
              >
            </Transition>
          </div>

          <figcaption class="px-1 pt-3">
            <span class="block text-sm font-semibold leading-5 text-foreground">
              {{ activeGeminiImage.title }}
            </span>
            <span class="mt-0.5 block text-xs leading-5 text-subtle">
              {{ activeGeminiImage.description }}
            </span>
          </figcaption>

          <div class="mt-3.5 grid grid-cols-3 gap-2.5 sm:gap-3" role="list" aria-label="Gemini TTS project previews">
            <button
              v-for="(image, index) in geminiTtsImages"
              :key="image.src"
              type="button"
              role="listitem"
              :aria-label="language === 'en'
                ? `Show Gemini TTS screenshot ${index + 1}`
                : `แสดงภาพหน้าจอ Gemini TTS ภาพที่ ${index + 1}`"
              :aria-pressed="activeGeminiImageIndex === index"
              class="group overflow-hidden rounded-lg border bg-surface shadow-[0_6px_16px_-12px_rgb(var(--color-foreground)/0.28)] transition-[border-color,box-shadow,opacity] duration-200 ease-out hover:shadow-[0_10px_22px_-14px_rgb(var(--color-foreground)/0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              :class="activeGeminiImageIndex === index
                ? 'border-accent/70 ring-1 ring-accent/25'
                : 'border-line/60 opacity-70 hover:border-accent/40 hover:opacity-100'"
              @click="activeGeminiImageIndex = index"
            >
              <img
                :src="image.src"
                :alt="`${image.title} thumbnail`"
                class="aspect-video w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.015] motion-reduce:transform-none"
              >
            </button>
          </div>
        </figure>

        <div
          class="mt-8"
          :class="project.id === 'gemini-tts' ? 'space-y-8' : 'space-y-7'"
        >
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
              {{
                project.id === 'gemini-tts'
                  ? (language === 'en' ? 'My Contribution' : 'สิ่งที่ผมมีส่วนร่วม')
                  : labels.roleTitle
              }}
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
                class="cursor-default rounded-lg border border-line/80 bg-elevated/70 px-3 py-1.5 text-sm font-medium leading-6 text-muted shadow-sm"
              >
                {{ technology }}
              </li>
            </ul>
          </section>
        </div>
      </div>

      <div class="border-t border-line pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <div :class="project.id === 'gemini-tts' ? 'space-y-8' : 'space-y-7'">
          <section>
            <h4 class="text-sm font-semibold leading-6 text-foreground">
              {{
                project.id === 'gemini-tts'
                  ? (language === 'en' ? 'Project Highlights' : 'สิ่งที่ได้ปรับปรุง')
                  : labels.keyFeaturesTitle
              }}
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

          <section v-if="project.id === 'gemini-tts'">
            <h4 class="text-sm font-semibold leading-6 text-foreground">
              {{ language === 'en' ? 'About BOTNOI Voice' : 'เกี่ยวกับ BOTNOI Voice' }}
            </h4>
            <p class="mt-2 text-sm leading-6 text-muted">
              {{
                language === 'en'
                  ? 'Gemini TTS is one of the features I contributed to during my internship at BOTNOI. You can explore the official BOTNOI Voice platform using the link below.'
                  : 'Gemini TTS เป็นหนึ่งในฟีเจอร์ที่ผมมีส่วนร่วมระหว่างฝึกงานที่ BOTNOI สามารถเข้าไปดูแพลตฟอร์ม BOTNOI Voice อย่างเป็นทางการได้จากลิงก์ด้านล่าง'
              }}
            </p>
            <a
              href="https://voice.botnoi.ai/"
              target="_blank"
              rel="noreferrer"
              class="mt-3 inline-flex min-h-11 items-center rounded-lg border border-accent/30 bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-strong hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transform-none"
            >
              Visit BOTNOI Voice ↗
            </a>
          </section>

          <section v-if="project.id !== 'gemini-tts'">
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

<style scoped>
.gallery-fade-enter-active,
.gallery-fade-leave-active {
  transition: opacity 220ms ease-in-out;
}

.gallery-fade-enter-from,
.gallery-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .gallery-fade-enter-active,
  .gallery-fade-leave-active {
    transition: none;
  }
}
</style>
