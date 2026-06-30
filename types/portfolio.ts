export interface PersonalIdentity {
  fullName: string
  nickname: string
}

export interface PortfolioIdentity extends PersonalIdentity {
  en: PersonalIdentity
  th: PersonalIdentity
}

export interface AboutContent {
  education: {
    current: string
  }
  career: {
    currentFocus: string
    futureGoal: string
  }
  interests: readonly string[]
  personality: readonly string[]
}

export type SkillCategoryKey = 'frontend' | 'tools' | 'design' | 'learning'

export interface SkillCategory {
  id: SkillCategoryKey
  skills: readonly string[]
}

export interface SkillsData {
  currentStack: readonly string[]
  categories: readonly SkillCategory[]
}

export type ProjectStatus = 'completed' | 'inProgress' | 'planned'
export type ProjectPreviewVariant = 'audio' | 'portfolio' | 'upcoming'

export interface LocalizedText {
  en: string
  th: string
}

export interface ProjectDetailData {
  overview: LocalizedText
  role: LocalizedText
  keyFeatures: readonly LocalizedText[]
  challenges: LocalizedText
  learning: LocalizedText
  links: {
    github: string | null
    liveDemo: string | null
  }
}

export interface ProjectData {
  id: string
  number: string
  title: string
  type: LocalizedText
  description: LocalizedText
  techStack: readonly string[]
  status: ProjectStatus
  preview: ProjectPreviewVariant
  detailHref: string
  details: ProjectDetailData
}

export interface PortfolioData {
  identity: PortfolioIdentity
  about: {
    en: AboutContent
    th: AboutContent
  }
  skills: SkillsData
  projects: readonly ProjectData[]
}

export interface HeroAction {
  label: string
  href: string
}

export interface HeroContent {
  greeting: string
  role: string
  description: string
  primaryAction: HeroAction
  secondaryAction: HeroAction
  visual: {
    label: string
  }
}

export interface AboutMessages {
  title: string
  identity: {
    title: string
    fullNameLabel: string
    nicknameLabel: string
  }
  education: {
    title: string
    currentLabel: string
  }
  career: {
    title: string
    currentFocusLabel: string
    futureGoalLabel: string
  }
  interests: {
    title: string
  }
  personality: {
    title: string
  }
}

export interface SkillsMessages {
  title: string
  subtitle: string
  currentStackTitle: string
  categories: Record<SkillCategoryKey, string>
}

export interface ProjectsMessages {
  title: string
  subtitle: string
  projectLabel: string
  projectDetailsLabel: string
  status: Record<ProjectStatus, string>
}

export interface ProjectDetailsMessages {
  title: string
  subtitle: string
  overviewTitle: string
  roleTitle: string
  techStackTitle: string
  keyFeaturesTitle: string
  challengesTitle: string
  learningTitle: string
  linksTitle: string
  githubLabel: string
  liveDemoLabel: string
  comingSoonLabel: string
}

export interface LocaleMessages {
  meta: {
    title: string
    description: string
  }
  navigation: {
    label: string
    homeLabel: string
    languageLabel: string
    themeLabel: string
  }
  hero: HeroContent
  about: AboutMessages
  skills: SkillsMessages
  projects: ProjectsMessages
  projectDetails: ProjectDetailsMessages
}
