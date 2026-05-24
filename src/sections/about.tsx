import { MotionSection } from "@/components/motion-section";
import { SectionHeading } from "@/components/section-heading";
import { aboutCards } from "@/data/profile";

export function AboutSection() {
  return (
    <MotionSection id="about" className="border-t border-border/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="About"
          description="把不同来源的能力拆成清晰的模块，方便你后续替换、补充和重新排序。"
        />

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {aboutCards.map((card) => (
            <article
              key={card.title}
              className="rounded-lg border border-border bg-surface p-5 shadow-sm shadow-slate-900/[0.03]"
            >
              <div className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                {card.title}
              </div>
              <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                {card.description}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {card.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
