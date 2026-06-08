import type { CartItem } from "@/types/product";

export function CartItems({ items }: { items: CartItem[] }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"
        >
          <div className="flex items-center gap-4">
            <div className="size-14 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
              📦
            </div>
            <div>
              <p className="font-semibold">{item.product.name}</p>
              <p className="text-sm text-[var(--muted)]">Cant: {item.quantity}</p>
            </div>
          </div>
          <span className="font-bold">${(item.product.price * item.quantity / 100).toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
}
