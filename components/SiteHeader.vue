<script setup lang="ts">
const { language, messages, setLanguage } = useLanguage()
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-30 border-b border-line/40 bg-canvas/80 backdrop-blur-md supports-[backdrop-filter]:bg-canvas/70"
  >
    <nav
      class="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-6 sm:px-10 lg:px-14"
      :aria-label="messages.navigation.label"
    >
      <a
        href="#home"
        class="inline-flex h-11 items-center rounded-md text-lg font-extrabold tracking-[-0.035em] text-foreground transition-colors hover:text-accent md:text-xl"
        :aria-label="messages.navigation.homeLabel"
      >
        Portfolio<span class="text-accent">.</span>
      </a>

      <div class="flex items-center gap-2">
        <div
          class="flex items-center rounded-md border border-line bg-surface p-0.5"
          role="group"
          :aria-label="messages.navigation.languageLabel"
        >
          <button
            v-for="locale in (['th', 'en'] as const)"
            :key="locale"
            type="button"
            class="rounded px-2.5 py-1.5 text-xs font-semibold transition-colors"
            :class="
              language === locale
                ? 'bg-foreground text-canvas'
                : 'text-muted hover:bg-elevated hover:text-foreground'
            "
            :aria-pressed="language === locale"
            @click="setLanguage(locale)"
          >
            {{ locale.toUpperCase() }}
          </button>
        </div>
        <ThemeToggle :label="messages.navigation.themeLabel" />
      </div>
    </nav>
  </header>
</template>
