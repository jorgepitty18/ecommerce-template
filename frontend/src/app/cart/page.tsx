import { createClient } from "@/lib/supabase/server";
import { api } from "@/lib/api";
import { CartItems } from "@/components/cart/cart-items";
import Link from "next/link";

export default async function CartPage() {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (!session) {
    return (
      <div className="text-center py-20 space-y-4">
        <h1 className="text-2xl font-bold">Carrito</h1>
        <p className="text-[var(--muted)]">Inicia sesión para ver tu carrito</p>
        <Link href="/auth/login" className="inline-block rounded-full bg-primary px-6 py-2 font-semibold text-black">
          Ingresar
        </Link>
      </div>
    );
  }

  const cart = await api.cart.get(session.access_token);
  const total = cart.items.reduce((sum: number, i: any) => sum + i.product.price * i.quantity, 0);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Carrito</h1>
      {cart.items.length === 0 ? (
        <p className="text-[var(--muted)]">Tu carrito está vacío</p>
      ) : (
        <>
          <CartItems items={cart.items} />
          <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
            <span className="text-xl font-bold">Total: ${(total / 100).toFixed(2)}</span>
            <Link
              href="/checkout"
              className="rounded-full bg-primary px-8 py-3 font-semibold text-black transition hover:opacity-90"
            >
              Pagar
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
