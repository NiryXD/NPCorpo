import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { use } from "react";
import { Eyebrow } from "@/components/eyebrow";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { LEGAL_DOCS } from "@/lib/legal-content";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return Object.keys(LEGAL_DOCS).map((doc) => ({ doc }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ doc: string }>;
}): Promise<Metadata> {
  const { doc } = await params;
  const content = LEGAL_DOCS[doc];
  if (!content) return { title: `Not found — ${SITE.name}` };
  return { title: `${content.title} — ${SITE.name}` };
}

export default function LegalPage({
  params,
}: Readonly<{ params: Promise<{ doc: string }> }>) {
  const { doc } = use(params);
  const content = LEGAL_DOCS[doc];
  if (!content) notFound();

  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
        <Eyebrow>legal</Eyebrow>
        <h1 className="font-display mt-6 text-3xl font-semibold tracking-tight">
          {content.title}
        </h1>
        <p className="text-muted-foreground mt-1 font-mono text-xs">
          Last updated {content.updated}
        </p>
        {content.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="font-mono text-sm uppercase">{section.heading}</h2>
            {section.body.map((paragraph, index) => (
              <p
                key={index}
                className="text-foreground/80 mt-2 text-sm leading-6"
              >
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </main>
      <SiteFooter />
    </div>
  );
}
