<script setup lang="ts">
import type { HeroContent } from '~/types/portfolio'

defineProps<{
  name: string
  hero: HeroContent
}>()
</script>

<template>
  <section
    id="home"
    class="relative isolate flex min-h-screen items-center overflow-hidden px-5 pb-24 pt-28 sm:px-8 sm:pb-28 sm:pt-32 lg:px-12"
    aria-labelledby="hero-title"
  >
    <div aria-hidden="true" class="absolute inset-x-0 top-20 -z-10 h-px bg-line" />

    <div
      class="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,.75fr)] lg:gap-24"
    >
      <div class="max-w-3xl">
        <p class="animate-fade-up text-base font-medium tracking-[-0.01em] text-accent">
          {{ hero.greeting }}
        </p>
        <h1
          id="hero-title"
          class="mt-3 max-w-3xl animate-fade-up text-balance text-5xl font-semibold leading-[1.08] tracking-[-0.04em] text-foreground [animation-delay:70ms] sm:text-6xl lg:text-[4.5rem]"
        >
          {{ name }}
        </h1>
        <p
          class="mt-5 animate-fade-up text-lg font-medium tracking-[-0.015em] text-foreground [animation-delay:120ms] sm:text-xl"
        >
          {{ hero.role }}
        </p>
        <p
          class="mt-5 max-w-2xl animate-fade-up text-pretty text-base leading-7 text-muted [animation-delay:180ms] sm:text-lg sm:leading-8"
        >
          {{ hero.description }}
        </p>

        <div class="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
          <BaseButton :href="hero.primaryAction.href">
            {{ hero.primaryAction.label }}
          </BaseButton>
          <BaseButton :href="hero.secondaryAction.href" variant="secondary">
            {{ hero.secondaryAction.label }}
          </BaseButton>
        </div>

      </div>

      <div
        class="mx-auto w-full max-w-[22rem] animate-fade-up [animation-delay:180ms] lg:mx-0 lg:justify-self-end"
      >
        <figure
          class="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-elevated shadow-soft"
          :aria-label="hero.visual.label"
        >
          <div class="absolute inset-0">
            <div
              aria-hidden="true"
              class="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgb(var(--color-accent)/.10),transparent_38%)]"
            />
            <div
              aria-hidden="true"
              class="absolute left-1/2 top-1/2 flex size-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface text-subtle shadow-sm sm:size-40"
            >
              <svg class="size-20 sm:size-24" fill="none" viewBox="0 0 96 96">
                <circle cx="48" cy="35" r="17" fill="currentColor" opacity=".55" />
                <path
                  d="M18 84c2.8-18 13.4-28 30-28s27.2 10 30 28"
                  fill="currentColor"
                  opacity=".55"
                />
              </svg>
            </div>

            <div
              class="absolute left-5 top-5 rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs font-medium tracking-[-0.01em] text-muted"
            >
              {{ hero.visual.label }}
            </div>

            <!-- Replace this placeholder with a profile image when one is available. -->
          </div>
        </figure>
      </div>
    </div>
  </section>
</template>
