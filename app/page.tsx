import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { IN_DEVELOPMENT, LIVE } from "@/lib/products";
import { SITE, SPECS } from "@/lib/site";
import { WORK } from "@/lib/work";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main className="flex flex-1 flex-col">
        {/* ----------------------------------------------------------- Hero */}
        <section className="relative isolate overflow-hidden">
          <div
            aria-hidden
            className="bg-grid text-foreground/[0.07] pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,black,transparent)]"
          />
          <div className="mx-auto w-full max-w-5xl px-6 pt-20 pb-24 sm:pt-28">
            <Eyebrow className="pq-rise">{`${SITE.shortName} corporation`}</Eyebrow>
            <h1
              className="pq-rise font-display mt-6 max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl"
              style={{ animationDelay: "60ms" }}
            >
              {SITE.tagline}
            </h1>
            <p
              className="pq-rise text-muted-foreground mt-6 max-w-xl text-lg text-balance"
              style={{ animationDelay: "120ms" }}
            >
              {SITE.description}
            </p>
            <div
              className="pq-rise mt-9"
              style={{ animationDelay: "180ms" }}
            >
              <Link
                href="/products"
                className="group bg-foreground text-background inline-flex h-12 items-center gap-2 px-7 font-mono text-sm tracking-wide uppercase transition hover:opacity-90"
              >
                See the products
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------- Products */}
        <section className="border-border/60 border-t">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
            <div className="flex items-end justify-between gap-4">
              <Eyebrow>live now</Eyebrow>
              <Link
                href="/products"
                className="text-foreground/70 hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs uppercase"
              >
                All products
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
            <div className="mt-8 grid gap-px sm:grid-cols-2">
              {LIVE.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
            <div className="mt-14">
              <Eyebrow>in development</Eyebrow>
            </div>
            <div className="mt-8 grid gap-px sm:grid-cols-2 lg:grid-cols-3">
              {IN_DEVELOPMENT.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ Open work */}
        <section className="border-border/60 border-t">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
            <Eyebrow>open work</Eyebrow>
            <ul className="border-border mt-8 border-t">
              {WORK.map((work) => (
                <li key={work.repo} className="border-border border-b">
                  <a
                    href={work.repo}
                    data-umami-event={`work-${work.name}`}
                    className="group hover:bg-muted/40 grid gap-x-6 gap-y-1 py-5 transition-colors sm:grid-cols-[16rem_1fr_auto]"
                  >
                    <span className="font-mono text-sm font-semibold">
                      {work.name}
                    </span>
                    <span className="text-muted-foreground text-sm leading-6">
                      {work.summary}
                    </span>
                    <span className="text-muted-foreground group-hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs uppercase">
                      {work.field}
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------------------------------------------------- Specs */}
        <section className="border-border/60 bg-muted/20 border-t">
          <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-20">
            <Eyebrow>company</Eyebrow>
            <dl className="border-border mt-8 border-t">
              {SPECS.map((spec) => (
                <div
                  key={spec.id}
                  className="border-border grid grid-cols-[3rem_1fr] gap-4 border-b py-5 sm:grid-cols-[4rem_12rem_1fr]"
                >
                  <span className="text-muted-foreground/60 font-mono text-sm">
                    {spec.id}
                  </span>
                  <dt className="font-mono text-sm uppercase">{spec.label}</dt>
                  <dd className="text-muted-foreground col-span-2 text-sm sm:col-span-1">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
