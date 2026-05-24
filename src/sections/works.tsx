import { MotionSection } from "@/components/motion-section";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { projectCategories, projects } from "@/data/projects";

export function WorksSection() {
  return (
    <MotionSection id="works" className="border-t border-border/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Works"
          description="每个分类先放占位项目卡片，后续你只需要替换 projects.ts 里的内容和图片路径。"
        />

        <div className="mt-10 space-y-12">
          {projectCategories.map((category) => {
            const items = projects.filter((project) => project.category === category);

            return (
              <section key={category} className="space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">
                      {category}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {items.length} 个占位项目卡片
                    </p>
                  </div>
                  <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Placeholder cases
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {items.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}
