import { createClient } from "@/lib/supabase/server";
import { api } from "@/lib/api";
import { redirect } from "next/navigation";

export default async function CheckoutPage() {
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) redirect("/auth/login");

  const result = await api.orders.checkout(session.access_token);

  return (
    <div className="mx-auto max-w-md text-center space-y-6 py-20">
      <div className="text-6xl">✅</div>
      <h1 className="text-3xl font-bold">Pedido confirmado</h1>
      <p className="text-[var(--muted)]">
        Tu pedido <span className="font-mono text-white">#{result.order.id}</span> ha sido creado.
      </p>
      <p className="text-sm text-[var(--muted)]">
        Recibirás un correo con los detalles de pago.
      </p>
    </div>
  );
}
