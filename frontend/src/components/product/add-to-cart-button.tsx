"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function AddToCartButton({ productId }: { productId: string }) {
  const router = useRouter();

  async function handleClick() {
    const supabase = createClient();
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return router.push("/auth/login");

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/cart/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ productId }),
    });
    router.refresh();
  }

  return (
    <button
      onClick={handleClick}
      className="w-full rounded-full bg-primary px-8 py-3 font-semibold text-black transition hover:opacity-90"
    >
      Agregar al carrito
    </button>
  );
}
