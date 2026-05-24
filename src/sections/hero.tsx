import { ArrowRight, Download } from "lucide-react";
import { MotionSection } from "@/components/motion-section";

export function HeroSection() {
  return (
    <MotionSection
      id="home"
      className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-12"
    >
      <div className="grid gap-8 lg:grid-cols-[1.25fr_0.85fr] lg:items-start">
        <div className="max-w-3xl space-y-6">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-accent">
              Your Name
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              AI × Visual × Product Thinking
            </h1>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              风景园林背景的视觉与 AI 应用实践者，关注 AIGC、内容体验与创意产品。
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-strong"
            >
              查看作品
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#resume"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              下载简历
              <Download className="h-4 w-4" />
            </a>
          </div>

          <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            面向上海、杭州、青岛的 AI 视觉、AIGC 内容、产品运营和创意产品实习。
          </p>
        </div>

        <div className="rounded-lg border border-border bg-surface p-4 shadow-sm shadow-slate-900/[0.03]">
          <div className="rounded-lg border border-border bg-gradient-to-br from-slate-200 via-slate-50 to-white p-4">
            <div className="flex aspect-[4/5] items-end rounded-md border border-white/70 bg-[linear-gradient(135deg,rgba(148,163,184,0.22),rgba(255,255,255,0.94))] p-4">
              <div className="space-y-2">
                <div className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  Profile Placeholder
                </div>
                <div className="text-sm text-muted-foreground">
                  灰色渐变占位区，后续可替换为头像、海报或项目视觉。
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { label: "摄影", value: "3 年经验" },
              { label: "家教", value: "3 年经验" },
              { label: "设计表达辅导", value: "2 年经验" },
              { label: "vibecoding", value: "独立进行中" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-border bg-white p-3"
              >
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {item.label}
                </div>
                <div className="mt-1 text-sm font-medium text-foreground">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
