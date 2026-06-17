import Link from "next/link";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/legal/privacy", label: "Privacy" },
  { href: "/legal/terms", label: "Terms" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-border/60 mt-auto border-t px-6 py-6">
      <nav className="text-muted-foreground mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs tracking-wide uppercase">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="hover:text-foreground transition-colors"
          >
            {link.label}
          </Link>
        ))}
        <span className="text-muted-foreground/50">
          © {SITE.foundedYear} {SITE.name}
        </span>
      </nav>
    </footer>
  );
}
