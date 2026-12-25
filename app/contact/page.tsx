import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { Eyebrow } from "@/components/eyebrow";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact — ${SITE.name}`,
  description: `Get in touch with ${SITE.name}.`,
};

export default function ContactPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16 sm:py-24">
        <Eyebrow>contact</Eyebrow>
        <h1 className="font-display mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
          Get in touch.
        </h1>
        <p className="text-muted-foreground mt-6 max-w-xl text-base leading-7">
          Questions, bugs, or partnerships: open an issue on GitHub and it
          reaches us. Issues are public, so leave out anything private.
        </p>
        <a
          href={SITE.contactUrl}
          data-umami-event="contact"
          className="bg-foreground text-background mt-9 inline-flex h-12 items-center gap-2 px-7 font-mono text-sm tracking-wide uppercase transition hover:opacity-90"
        >
          Open an issue
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </main>
      <SiteFooter />
    </div>
  );
}
