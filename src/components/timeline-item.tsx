type TimelineItemProps = {
  period: string;
  title: string;
  subtitle: string;
  description: string;
};

export function TimelineItem({
  period,
  title,
  subtitle,
  description,
}: TimelineItemProps) {
  return (
    <li className="relative pl-5">
      <span className="absolute left-0 top-2 h-2.5 w-2.5 rounded-full bg-accent" />
      <div className="space-y-1 border-l border-border pl-4 pb-5">
        <div className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          {period}
        </div>
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
        <div className="text-sm text-muted-foreground">{subtitle}</div>
        <p className="text-sm leading-7 text-foreground/85">{description}</p>
      </div>
    </li>
  );
}
