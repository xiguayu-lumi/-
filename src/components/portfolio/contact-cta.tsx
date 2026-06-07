import { Mail } from "lucide-react";
import { contactEmail, contactSummary } from "@/data/profile";

export function ContactCTA() {
  return (
    <section
      id="contact"
      data-reveal
      className="reveal-section mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="relative overflow-hidden rounded-[28px] border border-[#0d0e0d] bg-panel-dark px-6 py-10 text-paper-strong sm:px-8 sm:py-12 lg:px-12 lg:py-14">
        <div className="max-w-3xl">
          <h2 className="max-w-2xl font-display text-[clamp(2.6rem,4.8vw,4.75rem)] leading-[0.94] text-paper-strong">
            定向求职青岛 AIGC / 视觉设计岗，支持远程，可稳定全职实习 6 个月。
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-paper/80 md:text-base">
            {contactSummary}
          </p>

          <div className="mt-10 border-t border-white/15 pt-8">
            <div className="text-[10px] uppercase tracking-[0.22em] text-paper/60">
              直接邮箱
            </div>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-3 inline-flex items-center gap-3 border-b border-white/25 pb-1 font-display text-3xl leading-tight text-paper-strong transition-opacity hover:opacity-70 md:text-5xl"
            >
              <Mail className="h-6 w-6" />
              {contactEmail}
            </a>
          </div>

        </div>

        <div className="pointer-events-none absolute -right-32 -bottom-32 h-[520px] w-[520px] rounded-full border border-white/10 opacity-80" />
      </div>
    </section>
  );
}
