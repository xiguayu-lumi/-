import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

type EditorialFrameProps = {
  variant: "rings" | "stripes" | "browser" | "photo" | "panel";
  label?: string;
  title: string;
  description?: string;
  previewImage?: string;
  previewAlt?: string;
  className?: string;
  children?: ReactNode;
  interactive?: boolean;
};

const backgroundStyles: Record<EditorialFrameProps["variant"], CSSProperties> = {
  rings: {
    backgroundImage:
      "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.98) 0 9%, rgba(255,255,255,0.7) 9.5% 11%, rgba(24,25,22,0.16) 11.5% 12.2%, transparent 12.5%), radial-gradient(circle at 50% 50%, transparent 0 26%, rgba(24,25,22,0.08) 26.5% 27.5%, transparent 28%), radial-gradient(circle at 50% 50%, transparent 0 44%, rgba(24,25,22,0.08) 44.5% 45.5%, transparent 46%), linear-gradient(135deg, #f8f8f5 0%, #dbdad4 100%)",
  },
  stripes: {
    backgroundImage:
      "repeating-linear-gradient(90deg, rgba(24,25,22,0.1) 0 1px, transparent 1px 9px), linear-gradient(180deg, #f8f8f5 0%, #deddd8 100%)",
  },
  browser: {
    backgroundImage:
      "linear-gradient(135deg, #f8f8f5 0%, #ecebe7 45%, #dddcd8 100%)",
  },
  photo: {
    backgroundImage:
      "radial-gradient(circle at 50% 38%, rgba(255,255,255,0.85) 0 5%, rgba(235,234,229,0.65) 5.5% 10%, transparent 10.5%), radial-gradient(circle at 50% 60%, rgba(24,25,22,0.18) 0 18%, transparent 18.5%), linear-gradient(180deg, rgba(255,255,255,0.25) 0%, rgba(231,231,226,0.72) 42%, rgba(195,194,189,0.95) 100%)",
  },
  panel: {
    backgroundImage:
      "linear-gradient(180deg, #f7f7f4 0%, #ecebe6 100%)",
  },
};

export function EditorialFrame({
  variant,
  label,
  title,
  description,
  previewImage,
  previewAlt,
  className,
  children,
  interactive = false,
}: EditorialFrameProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[28px] border border-line bg-paper-strong ${className ?? ""}`}
    >
      <div className="absolute inset-0" style={backgroundStyles[variant]} />
      {variant === "browser" ? (
        <div className="relative flex h-full flex-col transition-transform duration-500 ease-out group-hover:scale-[1.015]">
          <div className="flex items-center gap-2 border-b border-line bg-white/85 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#d6d4ce]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#d6d4ce]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#d6d4ce]" />
            <div className="ml-3 flex-1 rounded-full border border-line bg-paper px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              {label ?? "作品集预览"}
            </div>
          </div>
          {previewImage ? (
            <div className="relative flex-1 overflow-hidden bg-white">
              <Image
                src={previewImage}
                alt={previewAlt ?? title}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover object-top"
              />
            </div>
          ) : (
            <div className="grid flex-1 gap-4 p-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-[4/3] rounded-[20px] border border-line bg-white/75 p-3">
                  <div className="h-full rounded-[14px] bg-[linear-gradient(135deg,#f4eee7_0%,#d7c7b7_48%,#8a6f5d_100%)]" />
                </div>
                <div className="aspect-[4/3] rounded-[20px] border border-line bg-white/55 p-3">
                  <div className="h-3 w-16 rounded-full bg-ink/15" />
                  <div className="mt-4 space-y-2">
                    <div className="h-2.5 rounded-full bg-ink/12" />
                    <div className="h-2.5 w-4/5 rounded-full bg-ink/10" />
                    <div className="h-2.5 w-2/3 rounded-full bg-ink/10" />
                  </div>
                </div>
              </div>
              <div className="mt-auto rounded-[22px] border border-line bg-white/72 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                      {title}
                    </div>
                    <div className="mt-2 text-[15px] leading-7 text-ink">
                      {description ?? "结构化内容、低摩擦版式与编辑节奏。"}
                    </div>
                  </div>
                  <div className="rounded-full border border-line px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    LIVE
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : null}
      {variant !== "browser" ? (
        <div className="relative flex h-full flex-col justify-between p-4 transition-transform duration-500 ease-out group-hover:scale-[1.015] md:p-5">
          <div className="flex items-start justify-between gap-4">
            <div className="rounded-full border border-line bg-paper-strong px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              {label ?? "ARCHIVE"}
            </div>
            {variant === "panel" ? (
              <div className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                精选
              </div>
            ) : null}
          </div>
          <div className="space-y-2">
            <div className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              {title}
            </div>
            {description ? (
              <p className="max-w-[18rem] text-[14px] leading-6 text-ink-muted">
                {description}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
      {interactive ? (
        <div className="pointer-events-none absolute bottom-4 right-4 z-10 translate-y-1 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <span className="inline-flex items-center rounded-full border border-ink bg-paper-strong px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-ink shadow-[0_8px_24px_rgba(24,25,22,0.12)] transition-colors group-hover:bg-paper group-hover:tracking-[0.22em]">
            查看案例
          </span>
        </div>
      ) : null}
      {children ? <div className="relative">{children}</div> : null}
    </div>
  );
}
