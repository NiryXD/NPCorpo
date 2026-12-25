import type { Metadata } from "next";
import { Eyebrow } from "@/components/eyebrow";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { IN_DEVELOPMENT, LIVE, PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Products — ${SITE.name}`,
  description: `${PRODUCTS.length} independent products, ${LIVE.length} of them live.`,
};

export default function ProductsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16 sm:py-24">
        <Eyebrow>products</Eyebrow>
        <h1 className="font-display mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
          {PRODUCTS.length} products. One backbone.
        </h1>
        <p className="text-muted-foreground mt-6 max-w-xl text-base leading-7">
          Each is independent. They share nothing but a parent company.
        </p>

        <h2 className="eyebrow mt-12">Live</h2>
        <div className="mt-6 grid gap-px sm:grid-cols-2">
          {LIVE.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        <h2 className="eyebrow mt-14">In development</h2>
        <div className="mt-6 grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {IN_DEVELOPMENT.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
