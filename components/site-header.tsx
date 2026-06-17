import Link from "next/link";
import { CommandPalette } from "@/components/command-palette";
import { ThemeToggle } from "@/components/theme-toggle";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-border/60 flex items-center justify-between gap-4 border-b px-6 py-4">
      <div className="flex items-center gap-8">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-[0.2em] uppercase"
        >
          {SITE.name}
        </Link>
        <nav className="text-muted-foreground hidden items-center gap-5 font-mono text-xs tracking-wide uppercase sm:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <CommandPalette />
        <ThemeToggle />
      </div>
    </header>
  );
}
