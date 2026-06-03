import { profileSnapshot } from "@/data/profile";
import { SectionHeading } from "@/components/portfolio/section-heading";

export function ProfileSnapshot() {
  return (
    <section id="profile" data-reveal className="reveal-section mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
      <SectionHeading
        index="01"
        label="简历概览"
        title="风景园林背景与数字创作并行。"
        description="把空间判断、视觉实践和产品思维放在同一页里，形成一个简洁的能力快照。"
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
