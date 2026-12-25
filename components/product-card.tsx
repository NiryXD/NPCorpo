import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group border-border hover:border-foreground flex flex-col border p-6 transition-colors"
    >
      {product.shot && (
        <Image
          src={product.shot}
          alt=""
          width={1280}
          height={800}
          className="border-border mb-6 h-auto w-full border grayscale transition group-hover:grayscale-0 group-focus-visible:grayscale-0"
        />
      )}
      <div className="flex items-center justify-between">
        <span className="eyebrow">{product.sector}</span>
        <span className="border-border text-muted-foreground border px-2 py-0.5 font-mono text-[10px] tracking-[0.15em]">
          {product.url ? "LIVE" : "IN DEVELOPMENT"}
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
