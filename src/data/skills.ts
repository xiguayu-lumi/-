export type SkillCard = {
  title: string;
  description: string;
  tools: string[];
};

export const skillCards: SkillCard[] = [
  {
    title: "AIGC 视觉流程",
    description:
      "熟练优化提示词、筛选素材、把控画面风格，依托 AIGC 工具落地完整视觉创意。",
    tools: ["ChatGPT", "STABLE DIFFUSION", "Flow"],
  },
  {
    title: "产品与界面思维",
    description:
      "梳理页面架构、规划用户流程、制作原型，可借助 AI 辅助前端完成简易页面落地。",
    tools: ["FIGMA", "Canva", "Stitch", "CURSOR"],
  },
  {
    title: "视觉叙事",
    description:
      "依托摄影、海报、版式、封面设计实操，把控画面氛围，完成内容视觉表达。",
    tools: ["LIGHTROOM", "INDESIGN", "PHOTOSHOP"],
  },
  {
    title: "内容与沟通",
    description:
      "擅长需求拆解、内容规划、方案梳理，具备内容输出与跨方协作经验。",
    tools: ["CHATGPT", "Obsidian", "NoteBookLM"],
  },
];
