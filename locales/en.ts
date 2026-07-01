import type { LocaleMessages } from '~/types/portfolio'

export default {
  meta: {
    title: 'Frontend Developer',
    description:
      'Frontend developer and student building accessible, thoughtful interfaces with Vue and Nuxt.',
  },
  navigation: {
    label: 'Main navigation',
    homeLabel: 'Go to home',
    languageLabel: 'Change language',
    themeLabel: 'Change color theme',
  },
  hero: {
    greeting: "Hi, I'm",
    role: 'Frontend Developer & Student',
    description:
      'I enjoy building clean, accessible, and user-friendly web applications while continuing to learn about cybersecurity.',
    primaryAction: {
      label: 'Explore my work',
      href: '#projects',
    },
    secondaryAction: {
      label: 'About me',
      href: '#about',
    },
    visual: {
      label: 'Profile',
    },
  },
  about: {
    title: 'About Me',
    identity: {
      title: 'Identity',
      fullNameLabel: 'Full Name',
      nicknameLabel: 'Nickname',
    },
    education: {
      title: 'Education',
      currentLabel: 'Current',
    },
    career: {
      title: 'Career Goal',
      currentFocusLabel: 'Current Focus',
      futureGoalLabel: 'Future Goal',
    },
    interests: {
      title: 'Interests',
    },
    personality: {
      title: 'Personality',
    },
  },
  skills: {
    title: 'Skills',
    subtitle: 'The technologies and tools I enjoy building with.',
    currentStackTitle: 'Current Stack',
    categories: {
      frontend: 'Frontend',
      tools: 'Tools',
      design: 'Design',
      learning: 'Currently Learning',
    },
  },
  projects: {
    title: 'Featured Projects',
    subtitle: 'A selection of work presented as concise case-study previews.',
    projectLabel: 'PROJECT',
    projectDetailsLabel: 'Project details',
    status: {
      completed: 'Completed',
      inProgress: 'In Progress',
      planned: 'Planned',
    },
  },
  projectDetails: {
    title: 'Case Study',
    subtitle: 'A closer look at the project, my contributions, the challenges I faced, and what I learned during development.',
    overviewTitle: 'Overview',
    roleTitle: 'My Role',
    techStackTitle: 'Tech Stack',
    keyFeaturesTitle: 'Key Features',
    challengesTitle: 'Challenges',
    learningTitle: 'What I Learned',
    linksTitle: 'Links',
    githubLabel: 'GitHub',
    liveDemoLabel: 'Live Demo',
    comingSoonLabel: 'Coming soon',
  },
} satisfies LocaleMessages
