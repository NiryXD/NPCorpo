import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group border-border hover:border-foreground flex flex-col border p-6 transition-colors"
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow">{product.sector}</span>
        <span className="border-border text-muted-foreground border px-2 py-0.5 font-mono text-[10px] tracking-[0.15em]">
          {product.tag}
        </span>
      </div>
      <h3 className="font-display mt-6 text-xl font-semibold tracking-tight">
        {product.name}
      </h3>
      <p className="mt-1 text-sm font-medium">{product.tagline}</p>
      <p className="text-muted-foreground mt-3 text-sm leading-6">
        {product.summary}
      </p>
      <span className="text-foreground/70 group-hover:text-foreground mt-6 inline-flex items-center gap-1.5 font-mono text-xs uppercase">
        View
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
