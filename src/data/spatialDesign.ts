export type SpatialProject = {
  id: string;
  title: string;
  subtitle: string;
  imageCount: number;
};

export const spatialDesignCover = "/images/spatial-design/cover.jpg";

export const spatialProjects: SpatialProject[] = [
  {
    id: "changfang-gaizao",
    title: "厂房改造设计",
    subtitle: "Industrial Renovation Design",
    imageCount: 2,
  },
  {
    id: "chengshi-gongyuan",
    title: "城市公园景观设计",
    subtitle: "Urban Park Landscape Design",
    imageCount: 4,
  },
  {
    id: "juzhuqu-jingguan",
    title: "居住区景观设计",
    subtitle: "Residential Landscape Design",
    imageCount: 2,
  },
  {
    id: "juzhuqu-guihua",
    title: "居住区规划设计",
    subtitle: "Residential Planning Design",
    imageCount: 2,
  },
  {
    id: "manshan-jiudian",
    title: "漫山度假酒店景观设计",
    subtitle: "Manshan Resort Hotel Landscape",
    imageCount: 3,
  },
  {
    id: "shengtai-jingguan",
    title: "生态景观设计",
    subtitle: "Ecological Landscape Design",
    imageCount: 3,
  },
];

export function getProjectImages(project: SpatialProject): string[] {
  return Array.from({ length: project.imageCount }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return `/images/spatial-design/${project.id}/${num}.jpg`;
  });
}
