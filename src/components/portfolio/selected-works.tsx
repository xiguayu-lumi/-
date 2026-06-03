import { SectionHeading } from "@/components/portfolio/section-heading";
import { EditorialFrame } from "@/components/portfolio/editorial-frame";
import { selectedWorks } from "@/data/projects";

export function SelectedWorks() {
  return (
    <section
      id="selected-works"
      data-reveal
      className="reveal-section mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <SectionHeading
        index="03"
        label="精选作品"
        title="一组编辑式案例研究。"
        description="这些区块保持足够大和清晰，后续替换真实内容时仍然能保留页面节奏与信息层级。"
      />

      <div className="mt-12 space-y-16">
        {selectedWorks.map((work, index) => (
          <article
            key={work.id}
            className="grid gap-10 border-t border-line pt-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-center"
          >
            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
              <EditorialFrame
                variant={work.mediaVariant}
                label={work.number}
                title={work.title}
                description={work.description}
                className="aspect-[16/10] shadow-[0_30px_70px_rgba(24,25,22,0.10)]"
                interactive
              />
            </div>

            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <div className="flex items-baseline gap-4">
                <span className="font-display text-4xl leading-none text-ink-muted">
                  {work.number}
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  {work.category}
                </span>
              </div>

              <h3 className="mt-5 max-w-xl font-display text-4xl leading-none text-ink md:text-5xl">
                {work.title}
              </h3>

              <p className="mt-5 max-w-xl text-[15px] leading-8 text-ink-muted md:text-lg">
                {work.description}
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="space-y-3 border-t border-line pt-4">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    职责
                  </div>
                  <div className="text-[15px] leading-8 text-ink">
                    {work.role}
                  </div>
                </div>
                <div className="space-y-3 border-t border-line pt-4">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    产出
                  </div>
                  <div className="text-[15px] leading-8 text-ink">
                    {work.output}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {work.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-line bg-paper-strong px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
