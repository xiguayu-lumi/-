import { brandName } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line/80">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-8 text-[10px] uppercase tracking-[0.22em] text-ink-muted sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <span>{brandName} / 个人作品集</span>
        <span>© 2026</span>
      </div>
    </footer>
  );
}
