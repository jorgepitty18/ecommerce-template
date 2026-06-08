import { api } from "@/lib/api";
import { AddToCartButton } from "./add-to-cart-button";

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await api.products.get(params.slug);

  return (
    <div className="grid gap-12 md:grid-cols-2">
      <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-6xl">
        📦
      </div>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-[var(--muted)] mt-2">{product.description}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-3xl font-bold">${(product.price / 100).toFixed(2)}</span>
          {product.compareAt && (
            <span className="text-lg text-[var(--muted)] line-through">
              ${(product.compareAt / 100).toFixed(2)}
            </span>
          )}
        </div>
        <AddToCartButton productId={product.id} />
      </div>
    </div>
  );
}
