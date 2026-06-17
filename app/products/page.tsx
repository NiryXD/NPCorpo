import type { Metadata } from "next";
import { Eyebrow } from "@/components/eyebrow";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PRODUCTS } from "@/lib/products";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Products — ${SITE.name}`,
  description: "Three independent products, all in development.",
};

export default function ProductsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16 sm:py-24">
        <Eyebrow>products</Eyebrow>
        <h1 className="font-display mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
          Three products. One backbone.
        </h1>
        <p className="text-muted-foreground mt-6 max-w-xl text-base leading-7">
          Each is independent and currently in development. They share nothing
          but a parent company.
        </p>

        <div className="mt-12 grid gap-px sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
