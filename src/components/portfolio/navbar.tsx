"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { brandName, navItems } from "@/data/profile";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-baseline gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink transition-colors group-hover:text-ink-muted">
            {brandName}
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.22em] text-ink-muted sm:inline">
            Portfolio
          </span>
        </a>

        <nav className="hidden flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted md:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="transition-colors hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="group hidden shrink-0 items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink transition-colors hover:text-ink-muted sm:inline-flex"
          >
            联系
            <span className="relative inline-flex h-4 w-8 overflow-hidden">
              <ArrowRight className="absolute left-0 top-0 h-4 w-4 transition-transform group-hover:translate-x-4" />
              <ArrowRight className="absolute left-4 top-0 h-4 w-4 transition-transform group-hover:translate-x-4" />
            </span>
          </a>
          <button
            type="button"
            aria-label="菜单"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((current) => !current)}
            className="inline-flex h-10 w-10 items-center justify-center text-ink md:hidden"
          >
            {isMenuOpen ? (
              <X className="h-7 w-7" aria-hidden="true" />
            ) : (
              <Menu className="h-7 w-7" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <nav className="mx-4 border border-ink bg-paper-strong p-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink shadow-[0_18px_36px_rgba(24,25,22,0.12)] md:hidden">
          <div className="grid gap-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-line pb-3 last:border-b-0 last:pb-0"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
