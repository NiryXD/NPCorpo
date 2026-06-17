import type { Metadata } from "next";
import { Eyebrow } from "@/components/eyebrow";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PRODUCTS } from "@/lib/products";
import { SITE, SPECS } from "@/lib/site";

export const metadata: Metadata = {
  title: `About — ${SITE.name}`,
  description: SITE.description,
};

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16 sm:py-24">
        <Eyebrow>about</Eyebrow>
        <h1 className="font-display mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
          A deliberately neutral parent company.
        </h1>

        <div className="text-muted-foreground mt-8 space-y-5 text-base leading-7">
          <p>
            {SITE.name} is a holding company. It exists to be calm, identical,
            and unremarkable — the steady backdrop behind a set of products that
            have nothing thematically in common.
          </p>
          <p>
            We are not a brand with a personality to perform. We are the quiet
            infrastructure: the legal entity, the shared engineering practice,
            and the patience to let three unrelated ideas develop on their own
            terms.
          </p>
        </div>

        <section className="mt-14">
          <Eyebrow>operating principles</Eyebrow>
          <ul className="mt-6 space-y-4">
            {[
              {
                title: "Boring on purpose",
                body: "The parent stays neutral so each product can be its own strange thing.",
              },
              {
                title: "Durable over loud",
                body: "We optimise for systems that keep working, not announcements.",
              },
              {
                title: "One backbone",
                body: "Shared tooling and standards; independent products on top.",
              },
            ].map((p) => (
              <li
                key={p.title}
                className="border-border flex flex-col gap-1 border-l py-1 pl-4"
              >
                <span className="font-mono text-sm uppercase">{p.title}</span>
                <span className="text-muted-foreground text-sm leading-6">
                  {p.body}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <Eyebrow>one company, three products</Eyebrow>
          <div className="border-border mt-6 border-t">
            {PRODUCTS.map((product) => (
              <div
                key={product.slug}
                className="border-border flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b py-4"
              >
                <span className="font-mono text-sm uppercase">
                  {product.name}
                </span>
                <span className="text-muted-foreground text-sm">
                  {product.tagline}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <Eyebrow>by the numbers</Eyebrow>
          <dl className="border-border mt-6 border-t">
            {SPECS.map((spec) => (
              <div
                key={spec.id}
                className="border-border grid grid-cols-[3rem_1fr] gap-4 border-b py-5"
              >
                <span className="text-muted-foreground/60 font-mono text-sm">
                  {spec.id}
                </span>
                <div>
                  <dt className="font-mono text-sm uppercase">{spec.label}</dt>
                  <dd className="text-muted-foreground mt-1 text-sm">
                    {spec.value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
