export type FeaturedWebApp = {
  title: string;
  category: string;
  year: string;
  role: string;
  liveUrl: string;
  previewImage: string;
  previewAlt: string;
  description: string;
  challenge: string;
  process: string;
  outcome: string;
  tools: string[];
  tags: string[];
};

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

export type SelectedWork = {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  role: string;
  output: string;
  tools: string[];
  mediaVariant: "photo" | "panel";
};

export type PhotographyItem = {
  id: string;
  title: string;
  file: string;
  alt: string;
};

export type PhotographyCategory = {
  id: "portrait" | "landscape" | "architecture";
  title: string;
  subtitle: string;
  description: string;
  cover: string;
  accent: string;
  items: PhotographyItem[];
};

export const featuredWebApp: FeaturedWebApp = {
  title: "LumiBook",
  category: "AI 网页应用 / 独立开发项目",
  year: "2026",
  role: "产品设定 / 前端实现 / 视觉与内容结构",
  liveUrl: "https://lumibook-424.netlify.app",
  previewImage: "/images/lumibook-homepage.png",
  previewAlt: "LumiBook 首页首屏截图",
  description:
    "一个面向情侣照片礼物场景的网页应用 Demo，用 AI 帮用户整理照片、生成文案、排版成册，并导出为可打印 PDF。",
  challenge:
    "把“照片整理”和“情感礼物”两个模糊需求，拆成用户能理解的制作流程、页面叙事和可试用的产品界面。",
  process:
    "从首页叙事、相册视觉、流程提示和 Demo 说明入手，用 Next.js 搭建可访问页面，并把 AI 生成与导出流程先做成 mock。",
  outcome:
    "完成一个可线上访问的 MVP：照片本地预览、不上传云端，并明确标注当前 AI 生成和 PDF 导出为演示流程。",
  tools: ["Next.js", "TypeScript", "CSS", "Netlify"],
  tags: ["AI 礼物工具", "MVP Demo", "照片画册", "产品叙事"],
};

export const selectedWorks: SelectedWork[] = [
  {
    id: "ai-visual-experiment",
    number: "01",
    category: "AI 视觉实验",
    title: "AI 视觉实验",
    description:
      "探索生成式 AI 与建筑/空间气质之间的交汇，形成可延展的视觉叙事方向。",
    role: "概念创作者 / 提示词整理",
    output: "情绪板、视觉方向、提示词迭代记录",
    tools: ["Midjourney", "Stable Diffusion", "ComfyUI"],
    mediaVariant: "photo",
  },
  {
    id: "spatial-design-selected-works",
    number: "02",
    category: "空间设计精选作品",
    title: "空间设计精选作品",
    description:
      "将专业训练中的空间逻辑转译为更清晰的展示语言，用于作品集与面试场景。",
    role: "图示 / 展示 / 视觉整理",
    output: "版式系统、图纸编排、展示页面",
    tools: ["AutoCAD", "Photoshop", "Illustrator"],
    mediaVariant: "panel",
  },
];

export const photographyCategories: PhotographyCategory[] = [
  {
    id: "portrait",
    title: "人像",
    subtitle: "Portrait",
    description: "以人物、造型和光线关系为核心，保留情绪、角色感与场景气氛。",
    cover: "/images/photography/group-01_blue-flower_4.png",
    accent: "from-[#141f24]/80 to-[#6e8797]/30",
    items: [
      {
        id: "blue-flower",
        title: "Blue Flower",
        file: "/images/photography/group-01_blue-flower_4.png",
        alt: "蓝色花朵主题人像拼贴",
      },
      {
        id: "pink-haze",
        title: "Pink Haze",
        file: "/images/photography/group-02_pink-haze_5.png",
        alt: "粉色雾感人像拼贴",
      },
      {
        id: "blue-light-fashion",
        title: "Blue Light Fashion",
        file: "/images/photography/group-03_blue-light-fashion_3.png",
        alt: "蓝色灯光时装人像拼贴",
      },
      {
        id: "threshold-interior",
        title: "Threshold Interior",
        file: "/images/photography/group-05_threshold-interior_5.png",
        alt: "室内光影人像拼贴",
      },
      {
        id: "forest-portraits",
        title: "Forest Portraits",
        file: "/images/photography/group-11_forest-portraits_4.png",
        alt: "森林环境人像拼贴",
      },
      {
        id: "meadow-air",
        title: "Meadow Air",
        file: "/images/photography/group-12_meadow-air_5.png",
        alt: "草地空气感人像拼贴",
      },
      {
        id: "warm-portraits",
        title: "Warm Portraits",
        file: "/images/photography/group-13_warm-portraits_4.png",
        alt: "暖色光线人像拼贴",
      },
    ],
  },
  {
    id: "landscape",
    title: "风光",
    subtitle: "Landscape",
    description: "从水面、街景、城市天际线和植物中寻找空间尺度与现场气息。",
    cover: "/images/photography/group-06_shore-minimal_5.png",
    accent: "from-[#dcecf0]/80 to-[#4daec1]/35",
    items: [
      {
        id: "village-lake",
        title: "Village Lake",
        file: "/images/photography/group-04_village-lake_4.png",
        alt: "村落湖面风光拼贴",
      },
      {
        id: "shore-minimal",
        title: "Shore Minimal",
        file: "/images/photography/group-06_shore-minimal_5.png",
        alt: "海岸与沙丘风光拼贴",
      },
      {
        id: "street-daily",
        title: "Street Daily",
        file: "/images/photography/group-07_street-daily_6.png",
        alt: "街头日常场景拼贴",
      },
      {
        id: "water-reflections",
        title: "Water Reflections",
        file: "/images/photography/group-08_water-reflections_5.png",
        alt: "水面反射与村镇风光拼贴",
      },
      {
        id: "city-skyline",
        title: "City Skyline",
        file: "/images/photography/group-14_city-skyline_4.png",
        alt: "城市天际线与运动风光拼贴",
      },
      {
        id: "branches-bridges",
        title: "Branches Bridges",
        file: "/images/photography/group-17_branches-bridges_4.png",
        alt: "枝叶桥梁与夜景风光拼贴",
      },
    ],
  },
  {
    id: "architecture",
    title: "建筑",
    subtitle: "Architecture",
    description: "关注建筑表皮、结构线条、工业空间与传统屋檐形成的秩序。",
    cover: "/images/photography/group-10_architecture-linework_5.png",
    accent: "from-[#f5f5f1]/80 to-[#313131]/25",
    items: [
      {
        id: "waterpark",
        title: "Waterpark",
        file: "/images/photography/group-09_waterpark_4.png",
        alt: "水上乐园建筑结构拼贴",
      },
      {
        id: "architecture-linework",
        title: "Architecture Linework",
        file: "/images/photography/group-10_architecture-linework_5.png",
        alt: "黑白建筑线条拼贴",
      },
      {
        id: "industry-motion",
        title: "Industry Motion",
        file: "/images/photography/group-15_industry-motion_4.png",
        alt: "工业建筑与道路运动拼贴",
      },
      {
        id: "spring-temple",
        title: "Spring Temple",
        file: "/images/photography/group-16_spring-temple_6.png",
        alt: "春日寺庙与屋顶结构拼贴",
      },
    ],
  },
];

// Backward-compatible exports for the previous project components and sections.
export const projects: Project[] = [
  {
    id: "featured-web-app",
    title: featuredWebApp.title,
    category: featuredWebApp.category,
    year: featuredWebApp.year,
    role: featuredWebApp.role,
    tools: featuredWebApp.tools,
    description: featuredWebApp.description,
    challenge: featuredWebApp.challenge,
    process: featuredWebApp.process,
    outcome: featuredWebApp.outcome,
    images: [],
  },
  {
    id: "ai-visual-experiment",
    title: selectedWorks[0].title,
    category: selectedWorks[0].category,
    year: "2025",
    role: selectedWorks[0].role,
    tools: selectedWorks[0].tools,
    description: selectedWorks[0].description,
    challenge: "探索生成式 AI 如何成为结构化的视觉语言。",
    process: "提示词研究、材质实验与反复筛选。",
    outcome: "形成一套可复用的视觉方向系统。",
    images: [],
  },
  {
    id: "spatial-design-selected-works",
    title: selectedWorks[1].title,
    category: selectedWorks[1].category,
    year: "2024",
    role: selectedWorks[1].role,
    tools: selectedWorks[1].tools,
    description: selectedWorks[1].description,
    challenge: "把工作室成果转译成更清晰的展示页面。",
    process: "网格控制、层级整理与顺序编排。",
    outcome: "形成一套以后还能继续复用的展示语言。",
    images: [],
  },
];

export const projectCategories = [
  "网页应用 / Vibecoding 项目",
  "AI 视觉实验",
  "空间设计精选作品",
] as const;
