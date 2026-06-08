"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({ email, password, options: { data: { name } } });
    if (error) return alert(error.message);
    router.push("/auth/login");
  }

  return (
    <div className="mx-auto max-w-sm space-y-6 py-20">
      <h1 className="text-2xl font-bold text-center">Crear cuenta</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text" placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm"
        />
        <input
          type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm"
        />
        <input
          type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm"
        />
        <button
          type="submit"
          className="w-full rounded-full bg-primary py-2.5 font-semibold text-black transition hover:opacity-90"
        >
          Crear cuenta
        </button>
      </form>
      <p className="text-center text-sm text-[var(--muted)]">
        ¿Ya tienes cuenta?{" "}
        <Link href="/auth/login" className="text-primary hover:underline">
          Ingresar
        </Link>
      </p>
    </div>
  );
}
