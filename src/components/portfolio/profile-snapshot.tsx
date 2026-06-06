import { profileSnapshot } from "@/data/profile";
import { SectionHeading } from "@/components/portfolio/section-heading";

export function ProfileSnapshot() {
  return (
    <section id="profile" data-reveal className="reveal-section mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
      <SectionHeading
        index="01"
        label="简历概览"
        title="风景园林出身，专注 AI + 视觉设计方向求职实习"
        description="以风景园林塑造的空间把控、美学判断力为核心，深耕 AI 驱动的视觉设计，完整呈现适配设计、AIGC 实习的个人能力。"
      />

        <div className="grid gap-4 sm:grid-cols-2">
          {profileSnapshot.map((item) => (
            <article
              key={item.label}
              className="border border-line bg-paper-strong p-5 md:p-6"
            >
              <div className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                {item.label}
              </div>
              <h3 className="mt-3 font-display text-2xl leading-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-8 text-ink-muted">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
