import { createClient } from "@/lib/supabase/server";
import { api } from "@/lib/api";
import { notFound } from "next/navigation";

export default async function OrderDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) return notFound();

  const orders = await api.orders.list(session.access_token);
  const order = orders.find((o: any) => o.id === params.id);
  if (!order) return notFound();

  return (
    <div className="mx-auto max-w-lg space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Pedido #{order.id.slice(0, 8)}</h1>
        <p className="text-sm text-[var(--muted)]">
          {new Date(order.createdAt).toLocaleDateString()} · {order.status}
        </p>
      </div>
      <div className="space-y-4">
        {order.items.map((item: any) => (
          <div key={item.id} className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
            <div>
              <p className="font-semibold">{item.product.name}</p>
              <p className="text-sm text-[var(--muted)]">×{item.quantity}</p>
            </div>
            <span className="font-bold">${(item.price * item.quantity / 100).toFixed(2)}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
        <span className="text-lg font-bold">Total</span>
        <span className="text-lg font-bold">${(order.total / 100).toFixed(2)}</span>
      </div>
    </div>
  );
}
