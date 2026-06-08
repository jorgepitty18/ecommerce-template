import { api } from "@/lib/api";
import { ProductCard } from "@/components/product/product-card";

export default async function ProductsPage() {
  const products = await api.products.list();

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Productos</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p: any) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
