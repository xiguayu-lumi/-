import { SectionHeading } from "@/components/portfolio/section-heading";
import { timelineEntries } from "@/data/timeline";

export function Timeline() {
  return (
    <section id="timeline" data-reveal className="reveal-section mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        index="06"
        label="时间线"
        title="学业与实践成长履历"
        description="以时间线梳理求学和实操经历，清晰呈现个人能力成长路径。"
      />

      <div className="relative mt-12 max-w-4xl">
        <div className="absolute left-4 top-0 h-full w-px bg-line" />
        <div className="space-y-14">
          {timelineEntries.map((entry) => (
            <article key={entry.title} className="relative grid gap-4 pl-12 md:grid-cols-[180px_1fr] md:gap-10 md:pl-0">
              <div className="md:text-right">
                <div className="text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                  {entry.period}
                </div>
              </div>
              <div className="absolute left-3.5 top-1 h-3 w-3 rounded-full border border-ink bg-paper-strong" />
              <div>
                <h3 className="font-display text-3xl leading-tight text-ink">{entry.title}</h3>
                <div className="mt-2 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  {entry.subtitle}
                </div>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-muted md:text-base">
                  {entry.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
