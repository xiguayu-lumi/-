import { MotionSection } from "@/components/motion-section";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/data/profile";

export function SkillsSection() {
  return (
    <MotionSection id="skills" className="border-t border-border/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Skills"
          description="把能力拆成更好阅读的标签组，后续可以直接替换成你真正想强调的关键词。"
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-2 xl:grid-cols-5">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-lg border border-border bg-surface p-5 shadow-sm shadow-slate-900/[0.03]"
            >
              <h3 className="text-sm font-semibold tracking-tight text-foreground">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border bg-white px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
