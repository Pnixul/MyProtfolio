<script setup lang="ts">
import type {
  AboutContent,
  AboutMessages,
  PersonalIdentity,
} from '~/types/portfolio'

defineProps<{
  content: AboutContent
  identity: PersonalIdentity
  labels: AboutMessages
}>()
</script>

<template>
  <section
    id="about"
    class="px-5 py-24 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    aria-labelledby="about-title"
  >
    <div class="mx-auto w-full max-w-6xl">
      <header class="mx-auto max-w-2xl text-center">
        <h2
          id="about-title"
          class="text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-4xl"
        >
          {{ labels.title }}
        </h2>
      </header>

      <div class="mt-14 grid gap-6 md:grid-cols-2">
        <AboutCard
          :title="labels.identity.title"
          class="animate-fade-up"
        >
          <dl class="space-y-6">
            <div>
              <dt class="text-sm font-medium leading-6 text-subtle">
                {{ labels.identity.fullNameLabel }}
              </dt>
              <dd class="mt-1.5 text-base font-medium leading-7 text-foreground">
                {{ identity.fullName }}
              </dd>
            </div>
            <div>
              <dt class="text-sm font-medium leading-6 text-subtle">
                {{ labels.identity.nicknameLabel }}
              </dt>
              <dd class="mt-1.5 text-base font-medium leading-7 text-foreground">
                {{ identity.nickname }}
              </dd>
            </div>
          </dl>
        </AboutCard>

        <AboutCard
          :title="labels.education.title"
          class="animate-fade-up [animation-delay:70ms]"
        >
          <dl>
            <div>
              <dt class="text-sm font-medium leading-6 text-subtle">
                {{ labels.education.currentLabel }}
              </dt>
              <dd class="mt-1.5 text-base leading-7 text-foreground">
                {{ content.education.current }}
              </dd>
            </div>
          </dl>
        </AboutCard>

        <AboutCard
          :title="labels.career.title"
          class="animate-fade-up [animation-delay:120ms]"
        >
          <dl class="space-y-6">
            <div>
              <dt class="text-sm font-medium leading-6 text-subtle">
                {{ labels.career.currentFocusLabel }}
              </dt>
              <dd class="mt-1.5 text-base leading-7 text-foreground">
                {{ content.career.currentFocus }}
              </dd>
            </div>
            <div>
              <dt class="text-sm font-medium leading-6 text-subtle">
                {{ labels.career.futureGoalLabel }}
              </dt>
              <dd class="mt-1.5 text-base leading-7 text-foreground">
                {{ content.career.futureGoal }}
              </dd>
            </div>
          </dl>
        </AboutCard>

        <AboutCard
          :title="labels.interests.title"
          class="animate-fade-up [animation-delay:170ms]"
        >
          <ul class="flex flex-wrap gap-2.5" role="list">
            <li
              v-for="interest in content.interests"
              :key="interest"
              class="cursor-default rounded-lg border border-line bg-elevated/70 px-3 py-1.5 text-sm font-medium leading-6 text-muted transition-colors duration-200 hover:border-subtle/60 hover:bg-elevated"
            >
              {{ interest }}
            </li>
          </ul>
        </AboutCard>

        <AboutCard
          :title="labels.personality.title"
          featured
          class="animate-fade-up md:col-span-2 [animation-delay:220ms]"
        >
          <div class="max-w-4xl space-y-4">
            <p
              v-for="statement in content.personality"
              :key="statement"
              class="text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8"
            >
              {{ statement }}
            </p>
          </div>
        </AboutCard>
      </div>
    </div>
  </section>
</template>
