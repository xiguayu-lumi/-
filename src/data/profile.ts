export const aboutCards = [
  {
    title: "风景园林",
    description: "空间审美与方案表达",
    detail:
      "本科训练让我熟悉图面组织、空间叙事和视觉层级，也让我习惯把复杂信息讲清楚。",
  },
  {
    title: "摄影",
    description: "构图、光影、后期与视觉叙事",
    detail:
      "3 年摄影经验让我对画面节奏、色彩统一和主题表达有稳定的判断。",
  },
  {
    title: "AI 工具",
    description: "辅助视觉生成、内容生产与网页原型开发",
    detail:
      "我把 AI 当作表达和效率工具，用来做视觉实验、内容整理和网页原型探索。",
  },
  {
    title: "教学经验",
    description: "沟通、表达、用户理解与知识拆解",
    detail:
      "3 年家教和 2 年设计表达辅导让我更擅长拆解问题、组织表达并理解用户需求。",
  },
] as const;

export const skillGroups = [
  {
    title: "AI & Creative Tools",
    items: ["ChatGPT", "Claude", "Midjourney", "Figma", "Photoshop", "Notion"],
  },
  {
    title: "Visual Design",
    items: ["Layout", "Typography", "Color System", "Presentation", "Information Hierarchy"],
  },
  {
    title: "Photography",
    items: ["Composition", "Light", "Retouching", "Visual Storytelling", "Scene Observation"],
  },
  {
    title: "Product & Web",
    items: ["Content Structure", "UI Thinking", "Vibecoding", "Prototype", "Front-end Basics"],
  },
  {
    title: "Communication",
    items: ["Teaching", "Problem Decomposition", "Expression", "User Understanding", "Presentation"],
  },
] as const;

export const resumeSections = [
  {
    title: "Education",
    items: [
      {
        period: "2021 - 2025",
        title: "沈阳建筑大学",
        subtitle: "风景园林专业",
        description: "在空间审美、方案表达和图面组织训练中建立基础能力。",
      },
    ],
  },
  {
    title: "Projects",
    items: [
      {
        period: "2024 - 2025",
        title: "独立 vibecoding 网页 App",
        subtitle: "个人项目",
        description: "从信息架构、页面搭建到内容迭代，练习把想法做成可运行网页。",
      },
      {
        period: "2024 - 2025",
        title: "AI 视觉与内容实验",
        subtitle: "视觉实验 / 作品集内容",
        description: "持续练习 AIGC 视觉、封面设计与内容表达。",
      },
    ],
  },
  {
    title: "Experience",
    items: [
      {
        period: "3 年",
        title: "家教经验",
        subtitle: "表达、沟通、拆解问题",
        description: "长期面向不同学习者调整讲解方式，培养了清晰表达和需求理解能力。",
      },
      {
        period: "2 年",
        title: "设计表达 / 课程设计辅导",
        subtitle: "内容梳理与讲述支持",
        description: "帮助整理课程设计表达逻辑，但不代做作业，重点是思路拆解和版面建议。",
      },
      {
        period: "3 年",
        title: "摄影经验",
        subtitle: "拍摄、后期与视觉叙事",
        description: "持续积累画面控制、风格统一与主题表达能力。",
      },
    ],
  },
  {
    title: "Awards / Others",
    items: [
      {
        period: "Placeholder",
        title: "待补充",
        subtitle: "后续可替换为奖项、证书、社团或额外项目",
        description: "预留给你后续补充的个人荣誉、竞赛、证书或更多实践经历。",
      },
    ],
  },
] as const;

export const contactItems = [
  {
    label: "邮箱",
    value: "yourname@email.com",
    href: "mailto:yourname@email.com",
  },
  {
    label: "GitHub",
    value: "github.com/yourname",
    href: "https://github.com/yourname",
  },
  {
    label: "作品链接",
    value: "Behance / 小红书 / Portfolio",
    href: "https://www.behance.net/yourname",
  },
] as const;
