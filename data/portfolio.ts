import type {
  PersonalIdentity,
  PortfolioData,
  ProjectDetailData,
} from '~/types/portfolio'

const englishIdentity = {
  fullName: 'Chitipat Rittichot',
  nickname: 'Pang Pond',
} satisfies PersonalIdentity

const thaiIdentity = {
  fullName: 'นายชิติพัฒน์ ฤทธิโชติ',
  nickname: 'ปังปอนด์',
} satisfies PersonalIdentity

const projectDetails = {
  geminiTts: {
    overview: {
      en: 'Temporary overview — replace this with verified context about the internship project, its purpose, and scope.',
      th: 'ภาพรวมชั่วคราว — แทนที่ด้วยข้อมูลจริงเกี่ยวกับโปรเจกต์ฝึกงาน จุดประสงค์ และขอบเขตของงาน',
    },
    role: {
      en: 'Temporary role description — add your actual responsibilities and contribution to the project.',
      th: 'คำอธิบายบทบาทชั่วคราว — เพิ่มหน้าที่และสิ่งที่คุณมีส่วนร่วมในโปรเจกต์ตามความเป็นจริง',
    },
    keyFeatures: [
      {
        en: 'Placeholder feature — replace this with a verified project feature.',
        th: 'ฟีเจอร์ชั่วคราว — แทนที่ด้วยฟีเจอร์จริงของโปรเจกต์',
      },
    ],
    challenges: {
      en: 'Temporary challenge notes — add a real technical or workflow challenge when the case study is ready.',
      th: 'ข้อมูลความท้าทายชั่วคราว — เพิ่มปัญหาด้านเทคนิคหรือขั้นตอนการทำงานจริงเมื่อเนื้อหาพร้อม',
    },
    learning: {
      en: 'Temporary learning notes — replace this with the lessons you can confirm from the project.',
      th: 'ข้อมูลการเรียนรู้ชั่วคราว — แทนที่ด้วยสิ่งที่ได้เรียนรู้จากโปรเจกต์ตามความเป็นจริง',
    },
    links: {
      github: null,
      liveDemo: null,
    },
  },
  portfolioWebsite: {
    overview: {
      en: 'Temporary overview — replace this with the portfolio’s confirmed goals, scope, and design decisions.',
      th: 'ภาพรวมชั่วคราว — แทนที่ด้วยเป้าหมาย ขอบเขต และแนวคิดการออกแบบของพอร์ตโฟลิโอตามความเป็นจริง',
    },
    role: {
      en: 'Temporary role description — add the work you completed and the decisions you owned.',
      th: 'คำอธิบายบทบาทชั่วคราว — เพิ่มงานที่คุณลงมือทำและการตัดสินใจที่คุณรับผิดชอบ',
    },
    keyFeatures: [
      {
        en: 'Placeholder feature — replace this with a verified portfolio feature.',
        th: 'ฟีเจอร์ชั่วคราว — แทนที่ด้วยฟีเจอร์จริงของพอร์ตโฟลิโอ',
      },
    ],
    challenges: {
      en: 'Temporary challenge notes — add an actual design or development problem you worked through.',
      th: 'ข้อมูลความท้าทายชั่วคราว — เพิ่มปัญหาด้านการออกแบบหรือการพัฒนาที่คุณได้แก้ไขจริง',
    },
    learning: {
      en: 'Temporary learning notes — replace this with specific lessons from building the portfolio.',
      th: 'ข้อมูลการเรียนรู้ชั่วคราว — แทนที่ด้วยสิ่งที่ได้เรียนรู้จากการสร้างพอร์ตโฟลิโอ',
    },
    links: {
      github: null,
      liveDemo: null,
    },
  },
  comingSoon: {
    overview: {
      en: 'Temporary overview — replace this when the next selected project has a confirmed direction.',
      th: 'ภาพรวมชั่วคราว — แทนที่เมื่อโปรเจกต์ถัดไปมีแนวทางที่ชัดเจนแล้ว',
    },
    role: {
      en: 'Temporary role description — add your real role after the project begins.',
      th: 'คำอธิบายบทบาทชั่วคราว — เพิ่มบทบาทจริงของคุณหลังจากเริ่มต้นโปรเจกต์',
    },
    keyFeatures: [
      {
        en: 'Placeholder feature — replace this after the project scope is defined.',
        th: 'ฟีเจอร์ชั่วคราว — แทนที่หลังจากกำหนดขอบเขตโปรเจกต์แล้ว',
      },
    ],
    challenges: {
      en: 'Temporary challenge notes — add this after real project challenges are known.',
      th: 'ข้อมูลความท้าทายชั่วคราว — เพิ่มข้อมูลเมื่อทราบความท้าทายจริงของโปรเจกต์',
    },
    learning: {
      en: 'Temporary learning notes — add this after there are real lessons to share.',
      th: 'ข้อมูลการเรียนรู้ชั่วคราว — เพิ่มข้อมูลเมื่อมีสิ่งที่ได้เรียนรู้จริงและพร้อมแบ่งปัน',
    },
    links: {
      github: null,
      liveDemo: null,
    },
  },
} satisfies Record<string, ProjectDetailData>

export const portfolio: PortfolioData = {
  identity: {
    ...englishIdentity,
    en: englishIdentity,
    th: thaiIdentity,
  },
  about: {
    en: {
      education: {
        current: 'Vocational Certificate in Computer Programming',
      },
      career: {
        currentFocus: 'Frontend Development',
        futureGoal: 'Cybersecurity',
      },
      interests: ['Frontend Development', 'Cybersecurity', 'UI/UX', 'AI Tools'],
      personality: [
        'I enjoy learning by building real projects and solving practical problems.',
        'I believe the best way to learn is by creating things that people can actually use.',
      ],
    },
    th: {
      education: {
        current: 'ประกาศนียบัตรวิชาชีพ (ปวช.) สาขาคอมพิวเตอร์โปรแกรมเมอร์',
      },
      career: {
        currentFocus: 'Frontend Development',
        futureGoal: 'Cybersecurity',
      },
      interests: ['Frontend Development', 'Cybersecurity', 'UI/UX', 'AI Tools'],
      personality: [
        'ผมชอบเรียนรู้ผ่านการลงมือทำโปรเจกต์จริง และการแก้ปัญหาที่สามารถนำไปใช้ได้จริง',
        'ผมเชื่อว่าวิธีเรียนรู้ที่ดีที่สุด คือการสร้างสิ่งที่ผู้คนสามารถนำไปใช้งานได้จริง',
      ],
    },
  },
  skills: {
    currentStack: ['Nuxt', 'Vue', 'Angular', 'TypeScript', 'Tailwind CSS', 'Git'],
    categories: [
      {
        id: 'frontend',
        skills: [
          'HTML',
          'CSS',
          'SCSS',
          'JavaScript',
          'TypeScript',
          'Vue',
          'Nuxt',
          'Angular',
          'Tailwind CSS',
        ],
      },
      {
        id: 'tools',
        skills: ['Git', 'GitHub', 'VS Code', 'Figma', 'Canva', 'Postman'],
      },
      {
        id: 'design',
        skills: ['Responsive Design', 'UI Design', 'UX Basics'],
      },
      {
        id: 'learning',
        skills: ['Cybersecurity', 'Network Fundamentals', 'Linux', 'OWASP', 'Web Security'],
      },
    ],
  },
  projects: [
    {
      id: 'gemini-tts',
      number: '01',
      title: 'Gemini TTS',
      type: {
        en: 'Internship Project',
        th: 'โปรเจกต์ฝึกงาน',
      },
      description: {
        en: 'Placeholder description — add a concise overview of the internship project, its purpose, and your contribution.',
        th: 'คำอธิบายชั่วคราว — เพิ่มภาพรวมสั้น ๆ เกี่ยวกับโปรเจกต์ฝึกงาน จุดประสงค์ และสิ่งที่คุณมีส่วนร่วม',
      },
      techStack: ['Tech stack pending'],
      status: 'completed',
      preview: 'audio',
      detailHref: '#project-gemini-tts',
      details: projectDetails.geminiTts,
    },
    {
      id: 'portfolio-website',
      number: '02',
      title: 'Portfolio Website',
      type: {
        en: 'Personal Project',
        th: 'โปรเจกต์ส่วนตัว',
      },
      description: {
        en: 'Placeholder description — add a concise overview of the portfolio, its goals, and the decisions behind it.',
        th: 'คำอธิบายชั่วคราว — เพิ่มภาพรวมสั้น ๆ เกี่ยวกับพอร์ตโฟลิโอ เป้าหมาย และแนวคิดเบื้องหลัง',
      },
      techStack: ['Tech stack pending'],
      status: 'inProgress',
      preview: 'portfolio',
      detailHref: '#project-portfolio-website',
      details: projectDetails.portfolioWebsite,
    },
    {
      id: 'coming-soon',
      number: '03',
      title: 'Coming Soon',
      type: {
        en: 'Planned Project',
        th: 'โปรเจกต์ที่วางแผนไว้',
      },
      description: {
        en: 'Placeholder description — replace this when the next selected project is ready to share.',
        th: 'คำอธิบายชั่วคราว — แทนที่ข้อความนี้เมื่อโปรเจกต์ถัดไปพร้อมนำเสนอ',
      },
      techStack: ['Tech stack pending'],
      status: 'planned',
      preview: 'upcoming',
      detailHref: '#project-coming-soon',
      details: projectDetails.comingSoon,
    },
  ],
}
