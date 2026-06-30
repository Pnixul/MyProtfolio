import en from '~/locales/en'
import th from '~/locales/th'

export type Language = 'en' | 'th'

const locales = { en, th } as const
const storageKey = 'portfolio-language'

export const useLanguage = () => {
  const language = useState<Language>('portfolio-language', () => 'en')
  const initialized = useState('portfolio-language-initialized', () => false)
  const messages = computed(() => locales[language.value])

  const setLanguage = (nextLanguage: Language) => {
    language.value = nextLanguage

    if (import.meta.client) {
      localStorage.setItem(storageKey, nextLanguage)
      document.documentElement.lang = nextLanguage
    }
  }

  onMounted(() => {
    if (initialized.value) return

    const savedLanguage = localStorage.getItem(storageKey)
    const browserUsesThai = navigator.languages.some((locale) =>
      locale.toLowerCase().startsWith('th'),
    )
    const detectedLanguage: Language =
      savedLanguage === 'th' || savedLanguage === 'en'
        ? savedLanguage
        : browserUsesThai
          ? 'th'
          : 'en'

    setLanguage(detectedLanguage)
    initialized.value = true
  })

  return {
    language: readonly(language),
    messages,
    setLanguage,
  }
}
