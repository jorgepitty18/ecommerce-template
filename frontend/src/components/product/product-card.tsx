import Link from "next/link";
import type { Product } from "@/types/product";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 space-y-4 transition hover:border-primary/50"
    >
      <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-4xl">
        📦
      </div>
      <div className="space-y-1">
        <h3 className="font-semibold group-hover:text-primary transition">{product.name}</h3>
        <p className="text-sm text-[var(--muted)] line-clamp-2">{product.description}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-lg font-bold">${(product.price / 100).toFixed(2)}</span>
        {product.compareAt && (
          <span className="text-sm text-[var(--muted)] line-through">
            ${(product.compareAt / 100).toFixed(2)}
          </span>
        )}
      </div>
    </Link>
  );
}
