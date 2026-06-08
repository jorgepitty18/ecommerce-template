import Link from "next/link";

export function Navbar() {
  return (
    <nav className="border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight">
          ecommerce
        </Link>
        <div className="flex items-center gap-6 text-sm text-[var(--muted)]">
          <Link href="/products" className="transition-colors hover:text-white">
            Productos
          </Link>
          <Link href="/cart" className="transition-colors hover:text-white">
            Carrito
          </Link>
          <Link href="/auth/login" className="transition-colors hover:text-white">
            Ingresar
          </Link>
        </div>
      </div>
    </nav>
  );
}
