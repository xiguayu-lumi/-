import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-surface p-4 shadow-sm shadow-slate-900/[0.03] transition-transform duration-300 hover:-translate-y-0.5">
      <div className="rounded-lg border border-border bg-gradient-to-br from-slate-200 via-slate-50 to-white p-4">
        <div className="flex aspect-[4/3] items-end justify-between rounded-md border border-white/70 bg-[linear-gradient(135deg,rgba(148,163,184,0.22),rgba(255,255,255,0.95))] p-4">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Image Placeholder
          </span>
          <span className="text-xs text-muted-foreground">
            {project.year}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-3">
        <div className="space-y-2">
          <div className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            {project.category}
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground">{project.description}</p>
        </div>

        <div className="space-y-1 text-sm text-foreground">
          <div>
            <span className="text-muted-foreground">项目类型：</span>
            {project.role}
          </div>
          <div>
            <span className="text-muted-foreground">工具：</span>
            {project.tools.join(" · ")}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-border bg-white px-2.5 py-1 text-xs text-muted-foreground"
            >
              {tool}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            查看详情
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
