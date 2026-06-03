const navItems = [
  { label: "简介", href: "#about" },
  { label: "作品", href: "#works" },
  { label: "能力", href: "#skills" },
  { label: "简历", href: "#resume" },
  { label: "联系", href: "#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <a href="#home" className="min-w-0">
          <div className="text-sm font-semibold tracking-tight text-foreground">
            廖光煜
          </div>
          <div className="text-xs text-muted-foreground">
            AI × 视觉 × 产品思维
          </div>
        </a>

        <nav className="w-full sm:w-auto">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground sm:gap-x-6">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-foreground focus-visible:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
