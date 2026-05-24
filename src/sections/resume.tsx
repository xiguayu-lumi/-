import { MotionSection } from "@/components/motion-section";
import { SectionHeading } from "@/components/section-heading";
import { TimelineItem } from "@/components/timeline-item";
import { resumeSections } from "@/data/profile";

export function ResumeSection() {
  return (
    <MotionSection id="resume" className="border-t border-border/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Resume"
          description="时间线结构适合后续往里继续加经历，不需要改整体布局。"
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {resumeSections.map((section) => (
            <article
              key={section.title}
              className="rounded-lg border border-border bg-surface p-5 shadow-sm shadow-slate-900/[0.03]"
            >
              <h3 className="text-base font-semibold tracking-tight text-foreground">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-1">
                {section.items.map((item) => (
                  <TimelineItem
                    key={`${section.title}-${item.title}-${item.period}`}
                    period={item.period}
                    title={item.title}
                    subtitle={item.subtitle}
                    description={item.description}
                  />
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
