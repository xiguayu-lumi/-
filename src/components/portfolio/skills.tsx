import { SectionHeading } from "@/components/portfolio/section-heading";
import { skillCards } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" data-reveal className="reveal-section mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        index="05"
        label="能力"
        title="有意保持克制而清晰的能力清单。"
        description="这些卡片不是装饰填充，而是让作品集能证明的事情变得可读。"
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {skillCards.map((card) => (
          <article key={card.title} className="border border-line bg-paper-strong p-5">
            <h3 className="border-b border-line pb-4 font-display text-2xl leading-tight text-ink">
              {card.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-ink-muted">{card.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {card.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded border border-line bg-paper px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
