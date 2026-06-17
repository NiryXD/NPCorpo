import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { use } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProduct, PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: `Not found — ${SITE.name}` };
  return {
    title: `${product.name} — ${SITE.name}`,
    description: product.tagline,
  };
}

export default function ProductPage({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = use(params);
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16 sm:py-24">
        <Link
          href="/products"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs uppercase"
        >
          <ArrowLeft className="size-3.5" />
          Products
        </Link>

        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="eyebrow">{product.sector}</p>
          <span className="border-border text-muted-foreground border px-2 py-0.5 font-mono text-[10px] tracking-[0.15em]">
            {product.tag}
          </span>
        </div>

        <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          {product.name}
        </h1>
        <p className="mt-2 text-lg font-medium">{product.tagline}</p>

        <div className="text-muted-foreground mt-8 space-y-5 text-base leading-7">
          {product.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className="border-border mt-12 border-t">
          {product.specs.map((spec) => (
            <div
              key={spec.label}
              className="border-border grid grid-cols-[8rem_1fr] gap-4 border-b py-4"
            >
              <dt className="text-muted-foreground font-mono text-xs uppercase">
                {spec.label}
              </dt>
              <dd className="font-mono text-sm">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </main>
      <SiteFooter />
    </div>
  );
}
