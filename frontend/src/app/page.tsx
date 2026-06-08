import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center space-y-4 py-20">
        <h1 className="text-5xl font-bold tracking-tight">Productos digitales</h1>
        <p className="text-lg text-[var(--muted)] max-w-lg mx-auto">
          Cursos, plantillas y herramientas para desarrolladores.
        </p>
        <Link
          href="/products"
          className="inline-block rounded-full bg-primary px-8 py-3 font-semibold text-black transition hover:opacity-90"
        >
          Ver productos
        </Link>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 space-y-3">
            <div className="aspect-video rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20" />
            <h3 className="font-semibold">Producto {i}</h3>
            <p className="text-sm text-[var(--muted)]">Descripción del producto.</p>
          </div>
        ))}
      </section>
    </div>
  );
}
