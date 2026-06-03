import { ArrowRight } from "lucide-react";
import Image from "next/image";
import {
  brandName,
  heroPortrait,
  heroPortraitAlt,
  heroServices,
  heroSummary,
  heroTags,
  heroTickerItems,
} from "@/data/profile";

export function Hero() {
  const tickerItems = [...heroTickerItems, ...heroTickerItems];

  return (
    <section
      id="top"
      data-reveal
      className="reveal-section relative mx-auto flex min-h-[88svh] max-w-[1440px] flex-col overflow-hidden px-4 pb-3 pt-16 sm:px-6 md:pb-20 lg:px-8"
    >
      <div className="relative z-10 pt-4 sm:pt-7">
        <h1 className="font-sans text-[4rem] font-black uppercase leading-[0.78] tracking-normal text-ink sm:text-[7rem] md:whitespace-nowrap md:text-[6rem] lg:text-[7.3rem] xl:text-[8.8rem]">
          <span className="block md:inline">LIAO</span>
          <span className="hidden md:inline"> </span>
          <span className="block md:inline">GUANGYU</span>
        </h1>
      </div>

      <div className="relative z-20 mt-6 grid flex-1 gap-7 md:-mt-4 md:grid-cols-[0.92fr_1.08fr] md:items-start lg:-mt-5">
        <div className="pb-3 md:pt-7 lg:pt-9">
          <div>
            <div className="max-w-[34rem]">
              {heroServices.map((service) => (
                <div key={service.label} className="overflow-hidden">
                  <p className="font-display text-5xl leading-[0.9] text-ink sm:text-6xl md:text-6xl lg:text-7xl">
                    {service.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 max-w-[31rem] text-[15px] leading-7 text-ink-muted sm:text-base">
              {heroSummary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2 md:hidden">
              {heroTags.map((tag) => (
                <span
                  key={tag.label}
                  className="border border-line bg-paper-strong px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted"
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative md:pt-7 lg:pt-9">
          <a
            href="#selected-works"
            className="absolute -left-2 top-4 z-30 hidden items-center gap-1 text-[18px] font-semibold text-ink md:flex"
            aria-label="跳转到精选作品"
          >
            <ArrowRight className="h-5 w-5 rotate-90" aria-hidden="true" />
            <ArrowRight className="h-5 w-5 rotate-90" aria-hidden="true" />
          </a>

          <div className="relative aspect-[4/3] overflow-hidden bg-paper-soft md:aspect-[1.23/1] lg:aspect-[1.58/1]">
            <Image
              src={heroPortrait}
              alt={heroPortraitAlt}
              fill
              priority
              sizes="(min-width: 1024px) 54vw, 100vw"
              className="object-cover grayscale"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(0,0,0,0.05))]" />
          </div>

          <div className="mt-3 flex items-center justify-between gap-4 border-t border-ink pt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
            <span>{brandName}</span>
            <span>Portfolio / 2026</span>
          </div>
        </div>
      </div>

      <div className="-mx-4 mt-3 overflow-hidden border-y border-ink bg-paper sm:-mx-6 md:absolute md:inset-x-0 md:bottom-0 md:mx-0 md:mt-0 lg:-mx-0">
        <div className="hero-ticker flex w-max items-center gap-6 py-1">
          {tickerItems.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-6 font-sans text-5xl font-black uppercase leading-none tracking-normal text-ink sm:text-6xl md:text-5xl lg:text-6xl"
            >
              {item}
              <ArrowRight className="h-8 w-8 shrink-0" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
