export type SkillCard = {
  title: string;
  description: string;
  tools: string[];
};

export const skillCards: SkillCard[] = [
  {
    title: "AIGC 视觉流程",
    description:
      "提示词迭代、图片筛选、风格控制与视觉概念探索。",
    tools: ["Midjourney", "Stable Diffusion", "ComfyUI"],
  },
  {
    title: "产品与界面思维",
    description:
      "页面结构、用户流程、原型逻辑与 AI 辅助前端开发。",
    tools: ["Figma", "React", "Tailwind CSS", "Cursor"],
  },
  {
    title: "视觉叙事",
    description:
      "摄影、海报设计、版式、氛围与内容封面设计。",
    tools: ["Lightroom", "InDesign", "Photoshop"],
  },
  {
    title: "内容与沟通",
    description:
      "教学经验、用户理解、知识拆解与内容规划。",
    tools: ["ChatGPT", "Notion", "Keynote"],
  },
];
