<script setup lang="ts">
import { portfolio } from '~/data/portfolio'

const { language, messages } = useLanguage()
const identity = computed(() => portfolio.identity[language.value])
const aboutContent = computed(() => portfolio.about[language.value])

useSeoMeta({
  title: () => `${identity.value.fullName} — ${messages.value.meta.title}`,
  description: () => messages.value.meta.description,
  ogTitle: () => `${identity.value.fullName} — ${messages.value.meta.title}`,
  ogDescription: () => messages.value.meta.description,
  ogType: 'website',
  twitterCard: 'summary_large_image',
})

useHead({
  htmlAttrs: {
    lang: () => language.value,
  },
})
</script>

<template>
  <SiteHeader />
  <main>
    <HeroSection :hero="messages.hero" :name="identity.fullName" />
    <AboutSection
      :content="aboutContent"
      :identity="identity"
      :labels="messages.about"
    />
    <SkillsSection :content="portfolio.skills" :labels="messages.skills" />
    <ProjectsSection
      :language="language"
      :labels="messages.projects"
      :projects="portfolio.projects"
    />
    <ProjectDetailsSection
      :language="language"
      :labels="messages.projectDetails"
      :projects="portfolio.projects"
    />
  </main>
</template>
