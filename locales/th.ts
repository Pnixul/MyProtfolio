import type { LocaleMessages } from '~/types/portfolio'

export default {
  meta: {
    title: 'นักพัฒนา Frontend',
    description:
      'นักพัฒนา Frontend และนักศึกษาที่สร้างอินเทอร์เฟซด้วย Vue และ Nuxt โดยใส่ใจทั้งผู้ใช้และคุณภาพของโค้ด',
  },
  navigation: {
    label: 'เมนูหลัก',
    homeLabel: 'กลับหน้าแรก',
    languageLabel: 'เปลี่ยนภาษา',
    themeLabel: 'เปลี่ยนธีมสี',
  },
  hero: {
    greeting: 'สวัสดี เราชื่อ',
    role: 'Frontend Developer และนักศึกษา',
    description:
      'เราชอบสร้างเว็บแอปพลิเคชันที่เรียบง่าย เข้าถึงได้ และใช้งานสะดวก พร้อมกับเรียนรู้ด้านความปลอดภัยไซเบอร์อย่างต่อเนื่อง',
    primaryAction: {
      label: 'ดูผลงาน',
      href: '#projects',
    },
    secondaryAction: {
      label: 'เกี่ยวกับเรา',
      href: '#about',
    },
    visual: {
      label: 'โปรไฟล์',
    },
  },
  about: {
    title: 'เกี่ยวกับฉัน',
    identity: {
      title: 'ข้อมูลส่วนตัว',
      fullNameLabel: 'ชื่อ',
      nicknameLabel: 'ชื่อเล่น',
    },
    education: {
      title: 'การศึกษา',
      currentLabel: 'กำลังศึกษา',
    },
    career: {
      title: 'เป้าหมายด้านอาชีพ',
      currentFocusLabel: 'สิ่งที่กำลังมุ่งเน้น',
      futureGoalLabel: 'เป้าหมายในอนาคต',
    },
    interests: {
      title: 'ความสนใจ',
    },
    personality: {
      title: 'แนวคิดของผม',
    },
  },
  skills: {
    title: 'ทักษะ',
    subtitle: 'เทคโนโลยีและเครื่องมือที่ผมใช้งานในการสร้างโปรเจกต์',
    currentStackTitle: 'เทคโนโลยีหลักที่ใช้',
    categories: {
      frontend: 'Frontend',
      tools: 'เครื่องมือ',
      design: 'การออกแบบ',
      learning: 'กำลังเรียนรู้',
    },
  },
  projects: {
    title: 'ผลงานที่เลือก',
    subtitle: 'ตัวอย่างผลงานในรูปแบบเรื่องราวสั้น ๆ ของแต่ละโปรเจกต์',
    projectLabel: 'PROJECT',
    projectDetailsLabel: 'รายละเอียดโปรเจกต์',
    status: {
      completed: 'เสร็จสมบูรณ์',
      inProgress: 'กำลังพัฒนา',
      planned: 'วางแผนไว้',
    },
  },
  projectDetails: {
    title: 'กรณีศึกษา',
    subtitle: 'เจาะลึกโปรเจกต์ สิ่งที่ผมมีส่วนร่วม ความท้าทายที่เจอ และสิ่งที่ได้เรียนรู้ระหว่างการพัฒนา',
    overviewTitle: 'ภาพรวม',
    roleTitle: 'บทบาทของผม',
    techStackTitle: 'Tech Stack',
    keyFeaturesTitle: 'ฟีเจอร์หลัก',
    challengesTitle: 'ความท้าทาย',
    learningTitle: 'สิ่งที่ได้เรียนรู้',
    linksTitle: 'ลิงก์',
    githubLabel: 'GitHub',
    liveDemoLabel: 'Live Demo',
    comingSoonLabel: 'เร็ว ๆ นี้',
  },
} satisfies LocaleMessages
