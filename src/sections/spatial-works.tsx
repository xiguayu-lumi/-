import { SpatialDesignOverlay } from "@/components/portfolio/spatial-design-overlay";
import { SectionHeading } from "@/components/portfolio/section-heading";

const tools = ["AutoCAD", "Photoshop", "Illustrator"];

export function SpatialWorksSection() {
  return (
    <section
      id="spatial-works"
      data-reveal
      className="reveal-section mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <SectionHeading
        index="02"
        label="空间设计精选作品"
        title="空间设计精选作品"
        description="六个专业训练项目，涵盖景观、规划、建筑改造与生态设计。"
      />

      <div className="mt-8 flex flex-wrap gap-2">
        {tools.map((tool) => (
          <span
            key={tool}
            className="rounded-full border border-line bg-paper-strong px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-ink-muted"
          >
            {tool}
          </span>
        ))}
      </div>

      <div className="mt-10">
        <SpatialDesignOverlay />
      </div>
    </section>
  );
}
