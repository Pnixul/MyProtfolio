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
      en: 'Gemini TTS is a web-based AI text-to-speech feature developed for BOTNOI Voice. It allows users to turn text into speech, choose a model, language, and voice, adjust voice settings, and manage generated audio in one interface.',
      th: 'Gemini TTS เป็นฟีเจอร์แปลงข้อความเป็นเสียงด้วย AI บนเว็บของ BOTNOI Voice ใช้สำหรับสร้างเสียงจากข้อความ โดยผู้ใช้สามารถเลือกโมเดล ภาษา และเสียง ปรับการตั้งค่าต่าง ๆ รวมถึงจัดการไฟล์เสียงที่สร้างไว้ได้ในที่เดียว',
    },
    role: {
      en: 'During my internship at BOTNOI, I contributed to improving the existing Gemini TTS interface. I refined layouts and UI components, improved visual consistency, reviewed the overall user experience, and worked with the development team to make focused improvements to the product.',
      th: 'ระหว่างฝึกงานที่ BOTNOI ผมได้ช่วยปรับปรุง UI เดิมของ Gemini TTS ทั้งการปรับเลย์เอาต์ อัปเดตคอมโพเนนต์ และทำให้หน้าตาโดยรวมสอดคล้องกันมากขึ้น นอกจากนี้ ผมยังได้ทบทวนประสบการณ์ใช้งานในภาพรวมและทำงานร่วมกับทีมพัฒนาเพื่อปรับรายละเอียดต่าง ๆ ของผลิตภัณฑ์',
    },
    keyFeatures: [
      {
        en: 'Refined the AI model and language selection interface to make the settings clearer and easier to use.',
        th: 'ปรับหน้าเลือกโมเดล AI และภาษา ให้ตั้งค่าได้ง่ายขึ้น',
      },
      {
        en: 'Added point usage information to the Generate button so users can clearly see the required points before generating audio.',
        th: 'เพิ่มการแสดงจำนวนพอยต์บนปุ่ม Generate เพื่อให้รู้ว่าต้องใช้กี่พอยต์ก่อนสร้างเสียง',
      },
      {
        en: 'Improved the header styling and reviewed the overall interface to create a more consistent user experience.',
        th: 'ปรับสีของ Header และช่วยเก็บรายละเอียดของหน้าเว็บให้ภาพรวมดูเข้ากันมากขึ้น',
      },
    ],
    challenges: {
      en: 'The biggest challenge was getting used to working in a real development environment. It was different from what I had learned in school, and I needed time to understand an existing codebase, the project structure, and how the team worked together. Once I became more familiar with the workflow, I felt more confident contributing to the project.',
      th: 'ความท้าทายหลักคือการปรับตัวให้เข้ากับการทำงานจริง ซึ่งค่อนข้างต่างจากที่เคยเรียนในมหาวิทยาลัย ช่วงแรกผมต้องใช้เวลาทำความเข้าใจโค้ดเดิม โครงสร้างโปรเจกต์ และวิธีทำงานร่วมกันของทีม พอเริ่มคุ้นกับขั้นตอนการทำงานมากขึ้น ผมก็มั่นใจและช่วยงานในโปรเจกต์ได้มากขึ้น',
    },
    learning: {
      en: 'Working on a real project taught me a lot more than I expected. I learned how to understand an existing project before making changes, work together with the team, and gradually adapt to a real development environment. This experience gave me a better understanding of what real software development is like, both technically and as a team.',
      th: 'การได้ทำงานกับโปรเจกต์จริง ทำให้ผมได้เรียนรู้อะไรมากกว่าที่คิด ทั้งการทำความเข้าใจระบบที่มีอยู่แล้ว การทำงานร่วมกับทีม และการค่อย ๆ ปรับตัวเข้ากับรูปแบบการทำงานจริง ประสบการณ์ครั้งนี้ทำให้ผมเข้าใจมากขึ้นว่าการพัฒนาซอฟต์แวร์ไม่ได้มีแค่การเขียนโค้ด แต่ยังรวมถึงการสื่อสาร การรับฟังความคิดเห็น และการทำงานร่วมกับคนอื่นเพื่อให้โปรเจกต์เดินหน้าไปด้วยกัน',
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
        en: 'During my internship at BOTNOI, I contributed to improving the existing Gemini TTS interface. My work focused on refining the UI, improving usability, and making the overall experience more consistent.',
        th: 'ระหว่างฝึกงานที่ BOTNOI ผมมีส่วนร่วมในการปรับปรุง UI เดิมของ Gemini TTS โดยเน้นการเก็บรายละเอียดของ UI ให้ใช้งานง่ายขึ้น และทำให้ภาพรวมของหน้าเว็บดูเข้ากันมากขึ้น',
      },
      techStack: ['Angular', 'TypeScript', 'Tailwind CSS'],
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
