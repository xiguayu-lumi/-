import { ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { EditorialFrame } from "@/components/portfolio/editorial-frame";
import { featuredWebApp } from "@/data/projects";

export function FeaturedWebApp() {
  return (
    <section
      id="featured-web-app"
      data-reveal
      className="reveal-section mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <SectionHeading
        index="02"
        label="重点网页项目"
        title="LumiBook：AI 情侣画册礼物工具。"
        description="这是一个已经部署上线的独立网页应用 Demo，用产品叙事、相册视觉和本地照片预览，验证一个可继续迭代的 AI 礼物工具方向。"
      />

      <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <EditorialFrame
            variant="browser"
            label={featuredWebApp.category}
            title={featuredWebApp.title}
            description={featuredWebApp.description}
            previewImage={featuredWebApp.previewImage}
            previewAlt={featuredWebApp.previewAlt}
            className="aspect-[16/10] shadow-[0_30px_70px_rgba(24,25,22,0.12)]"
            interactive
          />
        </div>

        <div>
          <div className="flex flex-wrap gap-2.5">
            <span className="rounded-full border border-line bg-paper-strong px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              {featuredWebApp.category}
            </span>
            <span className="rounded-full border border-line bg-paper-strong px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              {featuredWebApp.year}
            </span>
          </div>

          <h3 className="mt-6 max-w-xl font-display text-4xl leading-none text-ink md:text-[3.5rem]">
            {featuredWebApp.title}
          </h3>

          <p className="mt-5 max-w-xl text-[15px] leading-8 text-ink-muted md:text-lg">
            {featuredWebApp.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={featuredWebApp.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] !text-white transition-colors hover:bg-[#2a2b28]"
            >
              访问线上 Demo
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="space-y-3 border-t border-line pt-4">
              <div className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                职责
              </div>
              <div className="text-[15px] leading-8 text-ink">
                {featuredWebApp.role}
              </div>
            </div>
            <div className="space-y-3 border-t border-line pt-4">
              <div className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                产出
              </div>
              <div className="text-[15px] leading-8 text-ink">
                {featuredWebApp.outcome}
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-4 border-t border-line pt-6">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                挑战
              </div>
              <p className="mt-2 text-[15px] leading-8 text-ink-muted">
                {featuredWebApp.challenge}
              </p>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                过程
              </div>
              <p className="mt-2 text-[15px] leading-8 text-ink-muted">
                {featuredWebApp.process}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {featuredWebApp.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-line bg-paper-strong px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-ink-muted"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
