import { createClient } from "@/lib/supabase/server";
import { api } from "@/lib/api";
import Link from "next/link";

export default async function OrdersPage() {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    return (
      <div className="text-center py-20 space-y-4">
        <h1 className="text-2xl font-bold">Mis pedidos</h1>
        <p className="text-[var(--muted)]">Inicia sesión para ver tus pedidos</p>
      </div>
    );
  }

  const orders = await api.orders.list(session.access_token);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Mis pedidos</h1>
      {orders.length === 0 ? (
        <p className="text-[var(--muted)]">No tienes pedidos aún</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order: any) => (
            <Link
              key={order.id}
              href={`/orders/${order.id}`}
              className="block rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 transition hover:border-primary/50"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">#{order.id.slice(0, 8)}</p>
                  <p className="text-sm text-[var(--muted)]">
                    {new Date(order.createdAt).toLocaleDateString()} · {order.items.length} items
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-bold">${(order.total / 100).toFixed(2)}</span>
                  <p className="text-sm capitalize text-[var(--muted)]">{order.status}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
