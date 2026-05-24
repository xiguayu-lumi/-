export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  role: string;
  tools: string[];
  description: string;
  challenge: string;
  process: string;
  outcome: string;
  images: string[];
};

export const projects: Project[] = [
  {
    id: "ai-visual-01",
    title: "城市光影实验",
    category: "AI Visual Experiments",
    year: "2025",
    role: "Concept / Prompt / Visual Direction",
    tools: ["Midjourney", "ChatGPT", "Photoshop"],
    description: "用 AI 生成系列视觉概念，测试城市、自然与人物情绪之间的表达关系。",
    challenge: "如何让抽象情绪变成可发布的视觉方案，而不是零散的生成图。",
    process: "先整理关键词和情绪板，再做 prompt 迭代与版式收束。",
    outcome: "形成了可继续扩展的视觉语言模板，方便后续做专题内容。",
    images: ["/images/ai-visual-01.png", "/images/ai-visual-01-detail.png"],
  },
  {
    id: "ai-visual-02",
    title: "AIGC 内容封面系统",
    category: "AI Visual Experiments",
    year: "2024",
    role: "Visual / Layout / Content Design",
    tools: ["Figma", "Canva", "ChatGPT"],
    description: "围绕社媒封面、标题图和内容切图建立统一的视觉模板。",
    challenge: "封面要兼顾识别度、审美和后续批量复用。",
    process: "通过固定网格、标题层级和色彩约束提升一致性。",
    outcome: "输出一套适合学生作品集与社媒发布的轻量模板。",
    images: ["/images/ai-visual-02.png"],
  },
  {
    id: "photo-01",
    title: "校园建筑观察",
    category: "Photography",
    year: "2025",
    role: "Shooting / Editing / Visual Narrative",
    tools: ["Sony A7", "Lightroom", "Photoshop"],
    description: "记录校园空间中的光影、结构和人的活动状态。",
    challenge: "在日常场景里找到值得被观看的秩序感。",
    process: "从构图和时间段入手，统一后期色调。",
    outcome: "形成一组适合作品集和面试展示的空间摄影样本。",
    images: ["/images/photo-01.png", "/images/photo-01-detail.png"],
  },
  {
    id: "photo-02",
    title: "人像与光线练习",
    category: "Photography",
    year: "2024",
    role: "Portrait / Light Control / Retouch",
    tools: ["Sony A7", "Lightroom", "Capture One"],
    description: "围绕自然光、环境关系和人物气质进行长期练习。",
    challenge: "让照片既有情绪，也有清晰的主体关系。",
    process: "反复调整拍摄角度、光比和肤色处理。",
    outcome: "积累了稳定的人像拍摄与后期表达方法。",
    images: ["/images/photo-02.png"],
  },
  {
    id: "web-01",
    title: "独立 vibecoding 网页 App",
    category: "Web App / Vibecoding Project",
    year: "2025",
    role: "Product Thinking / Front-end / Content Structure",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    description: "独立搭建的网页应用原型，用来练习从内容结构到页面体验的完整落地。",
    challenge: "在没有技术背景的前提下，把需求拆成能运行的网页结构。",
    process: "先做信息架构，再搭页面组件和交互占位，最后持续迭代视觉。",
    outcome: "形成了面向产品思维和网页表达的自我迭代路径。",
    images: ["/images/web-01.png", "/images/web-01-detail.png"],
  },
  {
    id: "web-02",
    title: "内容整理与灵感收集工具",
    category: "Web App / Vibecoding Project",
    year: "2024",
    role: "Planning / UI / Iteration",
    tools: ["Figma", "Notion", "AI Assistants"],
    description: "面向灵感记录、内容梳理和主题归纳的轻量网页原型。",
    challenge: "让内容收集和视觉整理同时保持低负担。",
    process: "用模块化组件把条目、标签和笔记结构化。",
    outcome: "展示了从信息整理到网页表达的基本能力。",
    images: ["/images/web-02.png"],
  },
  {
    id: "spatial-01",
    title: "景观方案表达练习",
    category: "Spatial Design Selected Works",
    year: "2025",
    role: "Diagram / Presentation / Visual Organization",
    tools: ["AutoCAD", "Photoshop", "Illustrator"],
    description: "聚焦方案表达、图面组织和空间叙事的作品整理。",
    challenge: "将空间逻辑转化为更清晰的展示语言。",
    process: "通过分层排版、图示节奏和信息层级整理内容。",
    outcome: "保留专业训练背景，同时更贴近视觉与内容方向。",
    images: ["/images/spatial-01.png", "/images/spatial-01-detail.png"],
  },
  {
    id: "spatial-02",
    title: "课程设计展示稿",
    category: "Spatial Design Selected Works",
    year: "2024",
    role: "Layout / Storytelling / Graphic Support",
    tools: ["InDesign", "Illustrator", "Photoshop"],
    description: "以课程设计为基础，整理成更适合展示与讲述的页面结构。",
    challenge: "避免图多字杂，让版面真正服务于表达。",
    process: "统一网格、字号和图文关系，优化阅读顺序。",
    outcome: "可直接作为后续作品集中的专业背景补充。",
    images: ["/images/spatial-02.png"],
  },
];

export const projectCategories = [
  "AI Visual Experiments",
  "Photography",
  "Web App / Vibecoding Project",
  "Spatial Design Selected Works",
] as const;
