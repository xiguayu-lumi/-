export type NavItem = {
  label: string;
  href: string;
};

export type SnapshotCard = {
  label: string;
  title: string;
  detail: string;
};

export type HeroTag = {
  label: string;
};

export type HeroService = {
  label: string;
};

export type CollageItem = {
  label: string;
  title: string;
  detail: string;
  variant: "rings" | "stripes" | "browser";
};

export type ContactLink = {
  label: string;
  href: string;
  value: string;
};

export const brandName = "廖光煜";

export const navItems: NavItem[] = [
  { label: "简介", href: "#profile" },
  { label: "项目", href: "#featured-web-app" },
  { label: "作品", href: "#selected-works" },
  { label: "能力", href: "#skills" },
  { label: "时间线", href: "#timeline" },
  { label: "联系", href: "#contact" },
];

export const heroHeadline = "AI × 视觉 ×\n产品作品集";

export const heroRole =
  "风景园林学生 / AI 辅助创作者 / 视觉思考者";

export const heroSummary =
  "风景园林背景的视觉与 AI 应用实践者，关注 AIGC、内容体验与创意产品。";

export const heroTags: HeroTag[] = [
  { label: "可实习6个月" },
  { label: "目标岗位：AIGC / 产品运营 / 内容策略" },
];

export const heroServices: HeroService[] = [
  { label: "AI Visual Direction" },
  { label: "Creative Product" },
  { label: "Editorial Layout" },
  { label: "Storytelling" },
];

export const heroTickerItems = [
  "LumiBook",
  "AI Visual",
  "Photography",
  "Portfolio",
  "Spatial Design",
  "Content Strategy",
];

export const heroPortrait = "/images/hero-portrait.jpg";

export const heroPortraitAlt = "廖光煜证件照肖像";

export const heroCollage: CollageItem[] = [
  {
    label: "01",
    title: "编辑性研究",
    detail: "大量留白、环形结构与克制对比。",
    variant: "rings",
  },
  {
    label: "02",
    title: "材料节奏",
    detail: "纵向线条、层次色调与克制构图。",
    variant: "stripes",
  },
  {
    label: "03",
    title: "网页原型",
    detail: "紧凑浏览器框、产品逻辑与版式秩序。",
    variant: "browser",
  },
];

export const profileSnapshot: SnapshotCard[] = [
  {
    label: "教育",
    title: "风景园林",
    detail: "本科阶段系统学习空间规划、平面造景、色彩搭配，系统化打磨审美与造型逻辑，为视觉设计筑牢专业基础。",
  },
  {
    label: "经历",
    title: "视觉与内容策略",
    detail: "多次落地全流程视觉项目，熟练运用 AIGC 工具赋能创意产出，精通版式设计、内容统筹、需求对接与跨方沟通。",
  },
  {
    label: "目标岗位",
    title: "视觉设计、AIGC 应用实习生",
    detail: "求职范围青岛，应聘视觉设计、AIGC 内容落地类实习岗位，6月底可到岗实习。",
  },
  {
    label: "兴趣",
    title: "AIGC / Vibecoding / 摄影 / 运动",
    detail: "持续钻研 AIGC 工业化创作与 Vibe Coding 实践，日常通过纪实摄影沉淀画面感知，坚持运动保障高效执行力。",
  },
];

export const contactSummary =
  "作品集为个人实操项目汇总，欢迎通过邮箱洽谈实习合作。";

export const contactEmail = "xiguayu-gg@outlook.com";

export const contactLinks: ContactLink[] = [
  {
    label: "领英",
    value: "linkedin.com/in/yourname",
    href: "https://www.linkedin.com",
  },
  {
    label: "站点",
    value: "behance.net/yourname",
    href: "https://www.behance.net",
  },
  {
    label: "社媒",
    value: "@yourname",
    href: "https://www.instagram.com",
  },
];

// Backward-compatible exports for the previous section/component files.
export const aboutCards = [
  {
    title: "风景园林",
    description: "空间判断与编辑式排版",
    detail:
      "专业训练让我学会组织视觉信息，把复杂内容整理成可读页面。",
  },
  {
    title: "AI 视觉实践",
    description: "提示词、筛选与视觉方向",
    detail:
      "我把生成式工具当作视觉工作流的一部分，而不是跳过设计思考的捷径。",
  },
  {
    title: "产品思维",
    description: "结构、流程与迭代",
    detail:
      "搭建这个网站是在练习把模糊想法变成可复用的组件与内容结构。",
  },
  {
    title: "沟通表达",
    description: "教学、写作与解释",
    detail:
      "我重视把想法拆清楚，让别人不用额外解码也能理解。",
  },
];

export const skillGroups = [
  {
    title: "AI 与创意工具",
    items: ["ChatGPT", "Midjourney", "Stable Diffusion", "Figma"],
  },
  {
    title: "视觉设计",
    items: ["Layout", "Typography", "Color System", "Presentation"],
  },
  {
    title: "摄影",
    items: ["Composition", "Light", "Editing", "Storytelling"],
  },
  {
    title: "产品与网页",
    items: ["Structure", "UI Thinking", "Front-end Basics", "Prototype"],
  },
  {
    title: "沟通表达",
    items: ["Teaching", "Writing", "Decomposition", "User Understanding"],
  },
] as const;

export const resumeSections = [
  {
    title: "教育",
    items: [
      {
        period: "2022 - 2026",
        title: "沈阳建筑大学",
        subtitle: "风景园林学士",
        description:
          "空间训练奠定了我对构图、顺序和视觉清晰度的理解。",
      },
    ],
  },
  {
    title: "项目",
    items: [
      {
        period: "2024 - 2026",
        title: "独立网页应用项目",
        subtitle: "个人作品集与实验",
        description:
          "把静态想法做成可访问页面，让我理解了可复用结构和迭代方式。",
      },
      {
        period: "2024 - 2026",
        title: "AI 视觉实验",
        subtitle: "情绪板与提示词研究",
        description:
          "用来练习视觉方向、艺术指导与可控生成。",
      },
    ],
  },
  {
    title: "经历",
    items: [
      {
        period: "2021 - Present",
        title: "独立视觉实践",
        subtitle: "摄影 / 版式 / 沟通",
        description:
          "长期练习观察、编辑和把粗糙想法整理成清晰结果。",
      },
    ],
  },
  {
    title: "奖项 / 其他",
    items: [
      {
        period: "占位",
        title: "后续补充",
        subtitle: "奖项、证书、社团或其他实践",
        description:
          "等你有真实成果后，这一栏可以替换成正式内容。",
      },
    ],
  },
] as const;

export const contactItems = [
  {
    label: "邮箱",
    value: contactEmail,
    href: `mailto:${contactEmail}`,
  },
  {
    label: "站点",
    value: "behance.net/yourname",
    href: "https://www.behance.net",
  },
  {
    label: "社媒",
    value: "@yourname",
    href: "https://www.instagram.com",
  },
] as const;
