import { Code2, Link2, Mail, QrCode } from "lucide-react";
import { MotionSection } from "@/components/motion-section";
import { SectionHeading } from "@/components/section-heading";
import { contactItems } from "@/data/profile";

const iconMap = {
  Email: Mail,
  Behance: Link2,
  Instagram: Code2,
} as const;

export function ContactSection() {
  return (
    <MotionSection id="contact" className="border-t border-border/60 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Contact"
          description="联系方式和二位码都留好了，后续你只需要替换文字和真实地址。"
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="grid gap-4">
            {contactItems.map((item) => {
              const Icon =
                iconMap[item.label as keyof typeof iconMap] ?? QrCode;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="flex items-center justify-between gap-4 rounded-lg border border-border bg-surface p-5 shadow-sm shadow-slate-900/[0.03] transition-colors hover:border-accent hover:bg-white"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-white text-accent">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-foreground">
                        {item.label}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {item.value}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Placeholder
                  </span>
                </a>
              );
            })}
          </div>

          <article className="rounded-lg border border-border bg-surface p-5 shadow-sm shadow-slate-900/[0.03]">
            <div className="text-sm font-semibold text-foreground">微信二维码</div>
            <div className="mt-4 flex aspect-square items-center justify-center rounded-lg border border-border bg-gradient-to-br from-slate-200 via-slate-50 to-white">
              <div className="flex flex-col items-center gap-3 text-center text-muted-foreground">
                <QrCode className="h-8 w-8 text-accent" />
                <div className="text-sm">二维码占位区</div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              这里后续可以直接替换成真实微信二维码图片。
            </p>
          </article>
        </div>
      </div>
    </MotionSection>
  );
}
