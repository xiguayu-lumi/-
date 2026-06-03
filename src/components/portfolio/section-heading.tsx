type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <div
        className={`flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-ink-muted ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span>{index}</span>
        <span className="h-px w-10 bg-line" />
        <span>{label}</span>
      </div>
      <h2 className="mt-5 font-display text-4xl leading-none text-ink md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-[15px] leading-8 text-ink-muted md:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
