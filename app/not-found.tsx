import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center px-6 py-24">
        <Eyebrow>404</Eyebrow>
        <h1 className="font-display mt-6 text-5xl font-semibold tracking-tight">
          Page not found.
        </h1>
        <p className="text-muted-foreground mt-4 text-base">
          The page you were looking for does not exist.
        </p>
        <Link
          href="/"
          className="bg-foreground text-background mt-8 inline-flex h-11 items-center px-6 font-mono text-sm tracking-wide uppercase transition hover:opacity-90"
        >
          Back home
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}
